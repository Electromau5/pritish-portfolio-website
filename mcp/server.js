import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// The portfolio has no data API; its content is source files. This server exposes
// CRUD over those files, confined to ALLOWED_DIRS under the repo root.
const ROOT = path.resolve(process.env.PORTFOLIO_ROOT || path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const ALLOWED_DIRS = ['src', 'public', 'api'];
const TRASH_DIR = path.join(ROOT, '.mcp-trash');
const MAX_READ_BYTES = 400 * 1024;

const server = new Server(
  { name: 'portfolio', version: '1.0.0' },
  { capabilities: { tools: {} } }
);

// Resolve a repo-relative path and refuse anything outside the allowed dirs (incl. ../ and symlink-free prefix tricks).
const resolveSafe = (rel) => {
  if (typeof rel !== 'string' || !rel) throw new Error('path is required');
  const abs = path.resolve(ROOT, rel);
  const top = path.relative(ROOT, abs).split(path.sep)[0];
  if (abs !== ROOT && (abs.startsWith(ROOT + path.sep) === false || !ALLOWED_DIRS.includes(top))) {
    throw new Error(`Path "${rel}" is outside the allowed directories (${ALLOWED_DIRS.join(', ')})`);
  }
  if (abs === ROOT) throw new Error('Path must point inside one of: ' + ALLOWED_DIRS.join(', '));
  return abs;
};

const rel = (abs) => path.relative(ROOT, abs);
const text = (t) => ({ content: [{ type: 'text', text: typeof t === 'string' ? t : JSON.stringify(t, null, 2) }] });

const walk = async (dir, out = []) => {
  let entries;
  try { entries = await fs.readdir(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of entries) {
    if (e.name.startsWith('.')) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await walk(p, out);
    else {
      const st = await fs.stat(p);
      out.push({ path: rel(p), bytes: st.size, modified: st.mtime.toISOString().slice(0, 10) });
    }
  }
  return out;
};

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: 'list_files',
      description: `List files under the portfolio's content directories (${ALLOWED_DIRS.join(', ')}) with size and modified date. Optionally scope to a subdirectory and filter by substring.`,
      inputSchema: {
        type: 'object',
        properties: {
          dir: { type: 'string', description: 'Repo-relative directory, e.g. "src/components". Omit to list all allowed dirs.' },
          contains: { type: 'string', description: 'Only include paths containing this substring (case-insensitive).' }
        },
        required: []
      }
    },
    {
      name: 'read_file',
      description: `Read a file's full text. Path is repo-relative (e.g. "src/data/designSystems.js"). Files over ${MAX_READ_BYTES / 1024}KB are refused.`,
      inputSchema: {
        type: 'object',
        properties: { path: { type: 'string', description: 'Repo-relative file path' } },
        required: ['path']
      }
    },
    {
      name: 'create_file',
      description: 'Create a new file (and any missing parent directories). Fails if the file already exists; use update_file to change an existing one.',
      inputSchema: {
        type: 'object',
        properties: {
          path: { type: 'string', description: 'Repo-relative file path' },
          content: { type: 'string', description: 'Full file contents' }
        },
        required: ['path', 'content']
      }
    },
    {
      name: 'update_file',
      description: 'Modify an existing file. Either pass "content" to replace the whole file, or "find" + "replace" to swap one exact, unique occurrence of a string. Overwrites the working-tree file immediately; uncommitted prior contents are not backed up, so read the file first.',
      inputSchema: {
        type: 'object',
        properties: {
          path: { type: 'string', description: 'Repo-relative file path' },
          content: { type: 'string', description: 'Full replacement contents' },
          find: { type: 'string', description: 'Exact text to find (must occur exactly once)' },
          replace: { type: 'string', description: 'Replacement text for "find"' }
        },
        required: ['path']
      }
    },
    {
      name: 'delete_file',
      description: 'DESTRUCTIVE: delete a file from the working tree. The file is moved to .mcp-trash/ (gitignored) rather than unlinked, so it can be restored by hand, but it disappears from the site immediately and any page importing it will break. Always confirm with the user before calling.',
      inputSchema: {
        type: 'object',
        properties: { path: { type: 'string', description: 'Repo-relative file path' } },
        required: ['path']
      }
    }
  ]
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args = {} } = request.params;
  try {
    if (name === 'list_files') {
      const bases = args.dir ? [resolveSafe(args.dir)] : ALLOWED_DIRS.map((d) => path.join(ROOT, d));
      let files = (await Promise.all(bases.map((b) => walk(b)))).flat();
      if (args.contains) files = files.filter((f) => f.path.toLowerCase().includes(args.contains.toLowerCase()));
      return text(files);
    }

    if (name === 'read_file') {
      const abs = resolveSafe(args.path);
      const st = await fs.stat(abs);
      if (!st.isFile()) throw new Error(`${args.path} is not a file`);
      if (st.size > MAX_READ_BYTES) throw new Error(`${args.path} is ${Math.round(st.size / 1024)}KB, over the ${MAX_READ_BYTES / 1024}KB read limit`);
      return text(await fs.readFile(abs, 'utf8'));
    }

    if (name === 'create_file') {
      const abs = resolveSafe(args.path);
      if (typeof args.content !== 'string') throw new Error('content is required');
      await fs.mkdir(path.dirname(abs), { recursive: true });
      await fs.writeFile(abs, args.content, { flag: 'wx' }); // wx: fail if it exists
      return text({ created: rel(abs), bytes: Buffer.byteLength(args.content) });
    }

    if (name === 'update_file') {
      const abs = resolveSafe(args.path);
      const current = await fs.readFile(abs, 'utf8');
      let next;
      if (typeof args.content === 'string') {
        next = args.content;
      } else if (typeof args.find === 'string' && typeof args.replace === 'string') {
        const count = current.split(args.find).length - 1;
        if (count !== 1) throw new Error(`"find" must match exactly once in ${args.path}; found ${count}`);
        next = current.replace(args.find, () => args.replace);
      } else {
        throw new Error('Provide either "content", or both "find" and "replace"');
      }
      await fs.writeFile(abs, next);
      return text({ updated: rel(abs), bytes: Buffer.byteLength(next) });
    }

    if (name === 'delete_file') {
      const abs = resolveSafe(args.path);
      const st = await fs.stat(abs);
      if (!st.isFile()) throw new Error(`${args.path} is not a file`);
      const stamp = new Date().toISOString().replace(/[:.]/g, '-');
      const dest = path.join(TRASH_DIR, stamp, rel(abs));
      await fs.mkdir(path.dirname(dest), { recursive: true });
      await fs.rename(abs, dest);
      return text({ deleted: rel(abs), movedTo: rel(dest) });
    }

    throw new Error(`Unknown tool: ${name}`);
  } catch (err) {
    return { content: [{ type: 'text', text: `Error (${name}): ${err.message}` }], isError: true };
  }
});

await server.connect(new StdioServerTransport());
