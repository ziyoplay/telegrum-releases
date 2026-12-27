import { readdirSync, readFileSync, rmSync } from 'fs';
import { resolve } from 'path';
import { defineConfig, type Plugin, type PluginOption } from 'vite';

import baseConfig from './vite.config.ts';

// The website demo: the real client with `src/demo` in place of the API. `npm run build:demo`
const DEMO = resolve(import.meta.dirname, 'src/demo');
const OUT_DIR = resolve(import.meta.dirname, 'dist-demo');
const BOOT = 'demo-boot.js';
const CSP = `default-src 'self'; connect-src 'self' data: blob:; script-src 'self' 'wasm-unsafe-eval';
 style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; media-src 'self' data: blob:;
 object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'none'`.replace(/\s+/g, ' ');

// Speech recognition does not run in the demo, and the site has its own icons
const UNUSED_ASSETS = /^(nova|tinyasr|tinyasr-relaxed|model)-[^/]+\.(wasm|bin)$/;
const UNUSED_PUBLIC = [
  'app-icons', 'get', 'share', 'nojs.mp4', 'redirect.js', 'unsupported.png',
  ...['', '-dev'].flatMap((dev) => [
    `apple-touch-icon${dev}.png`, `icon-maskable${dev}-512x512.png`,
    ...['icon', 'icon-square'].flatMap((name) => [`${name}${dev}-192x192.png`, `${name}${dev}-512x512.png`]),
  ]),
  'icon-maskable-dev.svg',
];
// Colors of names and avatars, which the server sends to the real client
const PEER_COLORS = ['e17076', 'eda86c', 'a695e7', '7bc862', '6ec9cb', '65aadd', 'ee7aae'];

const demoPlugin: Plugin = {
  name: 'telegrum:demo',
  enforce: 'pre',
  resolveId(source, importer) {
    if (importer?.includes('/src/') && source.endsWith('worker/connector')) return resolve(DEMO, 'connector.ts');
    if (source === 'idb-keyval') return resolve(DEMO, 'idb-keyval.ts');
    if (/\/(setupServiceWorker|websync)$/.test(source)) return resolve(DEMO, 'empty.ts');
    return undefined;
  },
  transform(code, id) {
    if (process.env.DEMO_KEYS && id.endsWith('/util/localization/index.ts')) {
      return code.replace('langPackStringValue ??= fallbackLangPack', `if (shouldUseFallback) {
        ((globalThis as any).demoKeys ||= new Set()).add(langKey);
      }
      langPackStringValue ??= fallbackLangPack`);
    }
    if (!id.endsWith('/util/browser/windowEnvironment.ts')) return undefined;
    // Saves 23 MB of emoji pictures
    const result = code.replace(/export const IS_EMOJI_SUPPORTED = .*;/, 'export const IS_EMOJI_SUPPORTED = true;');
    if (result === code) this.error('IS_EMOJI_SUPPORTED not found');
    return result;
  },
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => html
      .replace(/<!-- Open Graph[\s\S]*?(?=<!-- Navigation)/, '')
      .replace(/<link rel="(canonical|apple-touch-icon|manifest)"[^>]*>/g, '')
      .replace('</title>', `</title>
  <meta name="robots" content="noindex">
  <style>:root{${PEER_COLORS.map((color, i) => `--color-peer-${i}:#${color}`).join(';')}}</style>`)
      .replace(/<script vite-ignore src="\.\/redirect\.js"><\/script>/, `<script vite-ignore src="./${BOOT}"></script>`),
  },
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: BOOT, source: readFileSync(resolve(DEMO, 'boot.js')) });
  },
  closeBundle() {
    const assets = resolve(OUT_DIR, 'assets');
    // Workers have a build of their own, so their files are dropped at the end
    readdirSync(assets).filter((name) => UNUSED_ASSETS.test(name)).forEach((name) => rmSync(resolve(assets, name)));
    UNUSED_PUBLIC.forEach((name) => rmSync(resolve(OUT_DIR, name), { recursive: true, force: true }));
  },
};

export default defineConfig(async (env) => {
  const config = await (baseConfig as (e: typeof env) => Promise<any>)(env);
  process.env.TG_CSP = CSP;
  const plugins = (config.plugins as PluginOption[]).flat(9)
    .filter((plugin: any) => plugin && !/static-copy|manifest|bundle/i.test(plugin.name));
  return {
    ...config,
    plugins: [demoPlugin, ...plugins],
    build: { ...config.build, sourcemap: false, outDir: OUT_DIR, reportCompressedSize: false },
  };
});
