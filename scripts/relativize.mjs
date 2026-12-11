// يحوّل الروابط المطلقة (/guides/x/) إلى روابط نسبية (../guides/x/index.html)
// لعرض الموقع المبني من أي مجلد أو استضافة ملفات بسيطة. الاستخدام: node scripts/relativize.mjs dist out
import { cpSync, readdirSync, readFileSync, writeFileSync, statSync, rmSync } from 'node:fs';
import { join, relative, dirname, posix } from 'node:path';
const [src = 'dist', out = 'dist-relative'] = process.argv.slice(2);
rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true });
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
for (const f of walk(out).filter((f) => f.endsWith('.html'))) {
  const dir = dirname(relative(out, f)).split('\\').join('/');
  const html = readFileSync(f, 'utf8').replace(/(href|src)="\/(?!\/)([^"#?]*)([^"]*)"/g, (_, attr, p, rest) => {
    let target = p === '' || p.endsWith('/') ? p + 'index.html' : p;
    let rel = posix.relative(dir === '.' ? '' : dir, target) || 'index.html';
    return `${attr}="${rel}${rest}"`;
  });
  writeFileSync(f, html);
}
console.log('done:', out);
