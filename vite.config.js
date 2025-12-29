import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve, join, relative } from "path";
import fs from "fs";
import manifest from "./src/manifest";

function replaceManifest() {
  return {
    name: 'replace-manifest',
    enforce: 'post',
    writeBundle(options) {
      const assetsDir = resolve(options.dir, 'assets');
      const files = fs.readdirSync(assetsDir);
      const backgroundFile = files.find(file => file.startsWith('background-'));
      const contentScriptFile = files.find(file => file.startsWith('contentScript-'));

      manifest.background.service_worker = `assets/${backgroundFile}`;
      manifest.content_scripts[0].js[0] = `assets/${contentScriptFile}`;

      const publicDir = resolve(__dirname, 'public');
      const publicFiles = getAllFiles(publicDir, ['background.ts']);
      const jsFiles = files.filter(file => file.endsWith('.js'));

      manifest.web_accessible_resources[0].resources = [...publicFiles, ...jsFiles.map(f => `assets/${f}`)];

      fs.writeFileSync(resolve(options.dir, 'manifest.json'), JSON.stringify(manifest, null, 2));
    }
  };
}

function getAllFiles(dir, exclude = []) {
  const files = [];
  function walk(dirPath) {
    const items = fs.readdirSync(dirPath);
    for (const item of items) {
      const fullPath = join(dirPath, item);
      const relPath = relative(dir, fullPath).replace(/\\/g, '/');
      if (exclude.includes(relPath)) continue;
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        walk(fullPath);
      } else {
        files.push(relPath);
      }
    }
  }
  walk(dir);
  return files;
}

export default defineConfig({
    plugins: [react(), tailwindcss(), replaceManifest()],
    resolve: {
        alias: {
            '@': resolve(__dirname, './src')
        }
    },
    root: ".", // wichtig – Projektroot
    build: {
        outDir: "dist",
        emptyOutDir: true,
        minify: 'terser',
        terserOptions: {
          compress: {
            drop_console: true,
          },
        },
        rollupOptions: {
            input: {
                main: resolve(__dirname, "index.html"),
                background: resolve(__dirname, "public/background.ts"),
                contentScript: resolve(__dirname, "src/content/contentScript.js")
            }
        }
    }
});
