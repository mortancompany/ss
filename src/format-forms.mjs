import fs from 'fs';
import path from 'path';

const dir = './src/components/apps';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  if (content.includes('min-h-[520px] flex flex-col')) return;

  // 1
  content = content.replace(
    /<div className="bg-gradient-to-br from-slate-800\/40 via-slate-900\/40 to-black\/40 backdrop-blur-xl border border-white\/10 rounded-\[24px\] p-6 lg:p-8 shadow-2xl relative overflow-hidden">/g,
    '<div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden min-h-[520px] flex flex-col">'
  );

  // 2
  content = content.replace(
    /<\/div>\s*<div className="space-y-6">/g,
    '</div>\n            <div className="space-y-6 flex-1 flex flex-col">'
  );

  // 3 & 4
  content = content.replace(
    /<div className="space-y-3">\s*<label className="text-\[11px\] font-semibold text-slate-400 uppercase tracking-widest(?: flex-shrink-0)?">\s*([^<]+)\s*<\/label>\s*<div className="relative group">/g,
    (match, p1) => {
        return `<div className="space-y-3 flex flex-col flex-1">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
                  ${p1.trim()}
                </label>
                <div className="relative group flex-1 flex flex-col">`;
    }
  );

  // 5 (add flex-shrink-0 to grid container)
  content = content.replace(
    /<\/textarea>\s*<\/div>\s*<\/div>\s*<div className="(grid grid-cols-[^"]*)">/g,
    (match, p1) => {
      if (!p1.includes('flex-shrink-0')) {
        return match.replace(p1, p1 + ' flex-shrink-0');
      }
      return match;
    }
  );

  // Also catch other grid wrappers that might be nested after textarea
  // For multiple grids, we can just replace the class if it's not the top wrapper
  // We'll skip for now if it misses some, we can do manual edits.

  // 6 remove rows from textarea
  content = content.replace(/rows={\d+}\s*/g, '');

  content = content.replace(/className="w-full bg-slate-900\/40 border border-white\/10 rounded-2xl pl-12 pr-5 py-4/g, 'className="w-full flex-1 bg-slate-900/40 border border-white/10 rounded-2xl pl-12 pr-5 py-4');

  fs.writeFileSync(filePath, content);
  console.log(`Patched ${file}`);
});
console.log('Done!');
