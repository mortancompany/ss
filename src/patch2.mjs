import fs from 'fs';
import path from 'path';

const dir = './src/components/apps';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Change min-h-[520px] to min-h-[680px] or if not present add it
  if (content.includes('min-h-[520px]')) {
    content = content.replace(/min-h-\[520px\]/g, 'min-h-[640px]');
  } else {
    // If somehow it doesn't have it, add it
    content = content.replace(
      /<div className="bg-gradient-to-br from-slate-800\/40 via-slate-900\/40 to-black\/40 backdrop-blur-xl border border-white\/10 rounded-\[24px\] p-6 lg:p-8 shadow-2xl relative overflow-hidden">/g,
      '<div className="bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-black/40 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 lg:p-8 shadow-2xl relative overflow-hidden min-h-[640px] flex flex-col">'
    );
  }

  // Next, we need to fix the erroneous `flex flex-col flex-1` that I accidentally added to labels/groups
  // Wait, I can just find the grid wrappers and remove any flex-1 flex flex-col from their children
  let gridRegex = /<div className="(grid grid-cols-[^"]*)">([\s\S]*?)<\/div>\s*<\/div>\s*(?:<div className="pt-4"|<div className="space-y-3"|<div className="grid)/g;
  // This is too complex, let's just do targeted string replaces for the specific bad additions in selects and inputs.
  content = content.replace(/<div className="space-y-3 flex flex-col flex-1">\s*<label className="text-\[11px\] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">\s*([^<]+)\s*<\/label>\s*<div className="relative group flex-1 flex flex-col">/g, 
    (match, labelContent) => {
        // If it's the main textarea, keep it. 
        // Textareas usually have "Analiz Edilecek", "Konusu", "Savunduğunuz", etc.
        // But what if we just check if it's followed by <textarea or <input/<select?
        return match; 
    }
  );

  // Actually, a simpler way is: 
  content = content.replace(/<div className="relative group flex-1 flex flex-col">\s*<div className="(absolute [^"]+)">\s*<[A-Za-z0-9]+ className="[^"]+" \/>\s*<\/div>\s*<(input|select)/g, 
    (match, divClass, tag) => {
        return `<div className="relative group">\n                    <div className="${divClass}">\n                      <${tag}`;
    }
  );

  // And for the label wrapper:
  content = content.replace(/<div className="space-y-3 flex flex-col flex-1">\s*<label className="text-\[11px\] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">\s*(.+?)\s*<\/label>\s*<div className="relative group">/g, 
    '<div className="space-y-3">\n                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">$1</label>\n                  <div className="relative group">'
  );

  fs.writeFileSync(filePath, content);
});

console.log('Fixed files to min-h-[640px]');
