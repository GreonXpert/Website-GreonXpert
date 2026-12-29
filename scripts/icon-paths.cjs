// npm run icons — after adding an icon to src/site/icons.js, updates the small
// drawings the admin panel shows in its icon picker.
const fs = require('node:fs');
const path = require('node:path');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');

const root = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'src/site/icons.js'), 'utf8');
const files = Object.fromEntries([...source.matchAll(/import (\w+) from '(@mui\/icons-material\/\w+)'/g)].map((m) => [m[1], m[2]]));
const list = source.match(/export const ICONS = \{([\s\S]*?)\n\};/)[1];
const out = {};
for (const [, name, alias] of list.matchAll(/^\s*(\w+)(?:: (\w+))?,/gm)) {
  const mod = require(files[alias || name]);
  out[name] = renderToStaticMarkup(React.createElement(mod.default || mod)).replace(/^[\s\S]*?<svg[^>]*>|<\/svg>$/g, '');
}
fs.writeFileSync(path.join(root, 'src/site/icon-paths.json'), `${JSON.stringify(out, null, 1)}\n`);
console.log(`${Object.keys(out).length} icons`);
