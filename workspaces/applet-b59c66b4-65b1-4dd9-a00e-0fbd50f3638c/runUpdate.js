const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/components/apps');

const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  if (content.includes('min-h-[590px]')) {
    content = content.replace(/min-h-\[590px\]/g, 'h-[635px]');
    changed = true;
  }
  
  if (content.includes('min-h-[610px]')) {
    content = content.replace(/min-h-\[610px\]/g, 'h-[635px]');
    changed = true;
  }

  // target the result card (be a bit more flexible because of newlines, but regex is using /g, let's just make it simpler)
  const classToFind = 'duration-500">';
  const classToReplace = 'duration-500 h-[635px] flex flex-col">';
  
  // Actually regex for result card:
  const resRegex = /(<div className="bg-gradient-[^"]*transition-all animate-in fade-in slide-in-from-bottom-4 duration-500)(">\s*<div className="absolute top-0 left-0 w-1 h-full bg-[^"]*"><\/div>\s*<div className="flex items-center gap-4 mb-8)((">)|(" shrink-0">))/g;
  
  if (resRegex.test(content)) {
    content = content.replace(resRegex, '$1 h-[635px] flex flex-col$2 shrink-0">');
    changed = true;
  }
  
  // prose container
  const proseRegex = /(<div className="prose prose-sm sm:prose-base max-w-none prose-invert prose-slate whitespace-pre-wrap leading-relaxed)(">)/g;
  if (proseRegex.test(content)) {
    content = content.replace(proseRegex, '$1 flex-1 overflow-y-auto pr-4 thin-scrollbar$2');
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(filePath, content);
  }
});
console.log('Update done');
