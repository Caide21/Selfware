const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const Module = require('node:module');
const { JSDOM } = require('jsdom');
const esbuild = require('esbuild');
const React = require('react');
const { act } = React;
const { createRoot } = require('react-dom/client');

// Test the real React components with a router stub. This does not emulate CSS
// perspective/layout; the visual review checklist remains a separate requirement.
test('portal-room interaction lifecycle', async (t) => {
  const project = path.resolve(__dirname, '..');
  const result = await esbuild.build({
    entryPoints: [path.join(project, 'components/Portfolio/PortalRoom.jsx')],
    bundle: true, write: false, platform: 'node', format: 'cjs', jsx: 'automatic',
    alias: { '@': project }, external: ['react', 'react/*'],
    plugins: [{ name: 'ui-test-adapters', setup(build) {
      build.onResolve({ filter: /^next\/(head|link|router)$/ }, (args) => ({ path: args.path, namespace: 'mock' }));
      build.onLoad({ filter: /.*/, namespace: 'mock' }, (args) => ({ contents:
        args.path === 'next/router' ? 'export const useRouter = () => globalThis.__portalTestRouter;' :
        args.path === 'next/head' ? 'export default function Head(){return null}' :
        "import React from 'react'; export default function Link({children,...props}){return React.createElement('a',props,children)}",
      }));
      build.onLoad({ filter: /\.module\.css$/ }, () => ({ contents: 'export default new Proxy({}, {get: (_,key) => key});', loader: 'js' }));
    } }],
  });
  const compiled = new Module(path.join(__dirname, 'portal-test-bundle.cjs'), module);
  compiled.filename = compiled.id;
  compiled.paths = Module._nodeModulePaths(project);
  compiled._compile(result.outputFiles[0].text, compiled.filename);
  const PortalRoom = compiled.exports.default;
  const dom = new JSDOM('<div id="root"></div>', { url: 'https://portal.test', pretendToBeVisual: true });
  const win = dom.window;
  global.window = win; global.document = win.document;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  global.requestAnimationFrame = win.requestAnimationFrame.bind(win);
  global.cancelAnimationFrame = win.cancelAnimationFrame.bind(win);
  let reduced = false;
  const motionListeners = new Set();
  win.matchMedia = () => ({ matches: reduced, addEventListener: (_, fn) => motionListeners.add(fn), removeEventListener: (_, fn) => motionListeners.delete(fn) });
  win.HTMLElement.prototype.setPointerCapture = function(id) { this._pointer = id; };
  win.HTMLElement.prototype.hasPointerCapture = function(id) { return this._pointer === id; };
  win.HTMLElement.prototype.releasePointerCapture = function() { this._pointer = null; };
  const routes = [];
  global.__portalTestRouter = { push: async (href) => { routes.push(href); return true; } };
  const container = win.document.getElementById('root');
  let root;
  async function mount() { root = createRoot(container); await act(async () => root.render(React.createElement(React.StrictMode, null, React.createElement(PortalRoom)))); }
  async function unmount() { await act(async () => root.unmount()); }
  const room = () => container.querySelector('[data-testid="portal-room"]');
  const selected = () => room().dataset.selected;
  const button = (label) => [...container.querySelectorAll('button')].find((node) => node.getAttribute('aria-label') === label || node.textContent === label);
  async function click(label) { const node = button(label); assert.ok(node, `Missing button: ${label}`); await act(async () => node.click()); }
  async function key(value) { await act(async () => room().dispatchEvent(new win.KeyboardEvent('keydown', { key: value, bubbles: true }))); }
  async function pointer(node, type, x, y = 100, pointerType = 'mouse') {
    const event = new win.MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: pointerType === 'mouse' ? 2 : 0 });
    Object.defineProperties(event, { pointerId: { value: 1 }, isPrimary: { value: true }, pointerType: { value: pointerType } });
    await act(async () => node.dispatchEvent(event));
  }
  async function wait(ms) { await act(async () => new Promise((resolve) => setTimeout(resolve, ms))); }

  try {
    await t.test('arrow controls, keyboard wrap and preference restoration', async () => {
      await mount();
      assert.equal(selected(), 'management');
      await click('Next path'); assert.equal(selected(), 'programming');
      await key('ArrowRight'); assert.equal(selected(), 'about');
      await key('ArrowRight'); assert.equal(selected(), 'waitering');
      await key('ArrowLeft'); assert.equal(selected(), 'about');
      await unmount(); await mount(); assert.equal(selected(), 'about');
    });
    await t.test('right-drag settles, cancellation settles, and dragging never enters', async () => {
      const surface = container.querySelector('[data-testid="orbit-surface"]');
      Object.defineProperty(surface, 'clientWidth', { value: 1000, configurable: true });
      await pointer(surface, 'pointerdown', 600); await pointer(surface, 'pointermove', 220); await pointer(surface, 'pointerup', 220);
      assert.equal(selected(), 'waitering');
      await act(async () => button('Enter Waitering').click());
      assert.equal(room().getAttribute('aria-busy'), 'false');
      assert.equal(routes.length, 0);
      await wait(500);
      await pointer(surface, 'pointerdown', 600); await pointer(surface, 'pointermove', 220); await pointer(surface, 'pointercancel', 220);
      assert.equal(selected(), 'management');
      await wait(500);
    });
    await t.test('touch swipe rotates but a vertical scroll does not', async () => {
      const surface = container.querySelector('[data-testid="orbit-surface"]');
      await pointer(surface, 'pointerdown', 600, 100, 'touch'); await pointer(surface, 'pointermove', 220, 105, 'touch'); await pointer(surface, 'pointerup', 220, 105, 'touch');
      assert.equal(selected(), 'programming'); await wait(500);
      await pointer(surface, 'pointerdown', 300, 100, 'touch'); await pointer(surface, 'pointermove', 295, 180, 'touch'); await pointer(surface, 'pointerup', 295, 180, 'touch');
      assert.equal(selected(), 'programming'); assert.equal(routes.length, 0);
    });
    await t.test('Escape cancels entry; a completed entry opens the selected route', async () => {
      await click('Enter Programming'); assert.equal(room().getAttribute('aria-busy'), 'true');
      await key('Escape'); await wait(700); assert.equal(routes.length, 0);
      await click('Enter Programming'); await wait(700); assert.equal(routes.at(-1), '/projects');
      await unmount(); await mount(); assert.equal(selected(), 'programming');
    });
    await t.test('Simple view persists and reduced motion defaults to direct links', async () => {
      await click('Simple view'); assert.equal(container.querySelector('[data-testid="orbit-surface"]'), null);
      assert.equal(container.querySelectorAll('a').length, 4);
      await unmount(); await mount(); assert.ok(button('Explore in 3D'));
      await unmount(); win.sessionStorage.clear(); reduced = true; await mount();
      assert.ok(button('Explore in 3D'));
      await click('Explore in 3D'); await click('Enter Management');
      assert.equal(routes.at(-1), '/experience/management');
      await unmount(); await mount();
    });
    await t.test('a failed route restores controls and shows an actionable error', async () => {
      global.__portalTestRouter.push = async () => { throw new Error('simulated route failure'); };
      await click('Enter Management');
      assert.equal(room().getAttribute('aria-busy'), 'false');
      assert.match(container.querySelector('[role="alert"]').textContent, /try again/);
      assert.equal(button('Next path').disabled, false);
    });
  } finally {
    if (root) await unmount();
    assert.equal(motionListeners.size, 0);
    dom.window.close();
    delete global.__portalTestRouter;
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});
