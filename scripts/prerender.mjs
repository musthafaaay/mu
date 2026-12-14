import { readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDirectory = path.join(projectRoot, 'dist');
const serverDirectory = path.join(distDirectory, '.ssr');
const serverEntry = path.join(serverDirectory, 'entry-server.js');
const htmlPath = path.join(distDirectory, 'index.html');
const htmlMarker = '<!--app-html-->';

const [{ render }, html] = await Promise.all([
  import(pathToFileURL(serverEntry).href),
  readFile(htmlPath, 'utf8'),
]);

if (!html.includes(htmlMarker)) {
  throw new Error(`Could not find the prerender marker in ${htmlPath}`);
}

const renderedApp = render();
await writeFile(htmlPath, html.replace(htmlMarker, renderedApp), 'utf8');

if (path.dirname(serverDirectory) !== distDirectory) {
  throw new Error('Refusing to remove a server build outside dist/.ssr');
}
await rm(serverDirectory, { recursive: true, force: true });
