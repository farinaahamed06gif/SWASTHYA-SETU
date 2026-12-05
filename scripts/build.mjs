import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import * as esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const assetsDir = path.join(distDir, 'assets');

fs.mkdirSync(assetsDir, { recursive: true });

const publicDir = path.join(rootDir, 'public');
if (fs.existsSync(publicDir)) {
  fs.cpSync(publicDir, distDir, { recursive: true });
}

await esbuild.build({
  entryPoints: [path.join(rootDir, 'src', 'main.jsx')],
  bundle: true,
  minify: true,
  sourcemap: false,
  format: 'esm',
  target: ['es2020'],
  jsx: 'automatic',
  loader: {
    '.js': 'jsx',
    '.jsx': 'jsx',
    '.css': 'css',
  },
  outfile: path.join(assetsDir, 'app.js'),
  define: {
    'process.env.NODE_ENV': '"production"',
  },
});

const htmlTemplate = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf-8');
const builtHtml = htmlTemplate
  .replace(
    '<script type="module" src="/src/main.jsx"></script>',
    '<link rel="stylesheet" href="/assets/app.css" />\n    <script type="module" src="/assets/app.js"></script>'
  );

fs.writeFileSync(path.join(distDir, 'index.html'), builtHtml, 'utf-8');
console.log('Swasthya Setu production bundle built to dist/');
