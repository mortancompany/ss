import fs from 'fs';
import path from 'path';

const dir = './src/components/apps';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Fix the missing </div> before <input or <select
  content = content.replace(
    /(<div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-500 group-focus-within:text-[a-z]+-400 transition-colors">)\s*<(input|select)/g,
    '$1</div>\n                      <$2'
  );

  // We should also check for absolute top-4 left-4 text-slate-500
  // WAIT, the text areas didn't get broken because their divClass didn't match `absolute` with `inset-y-0` if I only match that.
  // My patch2.mjs matched ANY `div className="absolute ..."` that followed `relative group flex-1 flex flex-col`.
  // Wait, did it break textarea icons too?
  content = content.replace(
    /(<div className="absolute top-4 left-4 text-slate-500 group-focus-within:text-[a-z]+-400 transition-colors pointer-events-none">)\s*<textarea/g,
    '$1</div>\n                      <textarea'
  );
  
  content = content.replace(
    /(<div className="absolute top-1\/2 -translate-y-1\/2 left-4 text-slate-500 group-focus-within:text-[a-z]+-400 transition-colors pointer-events-none">)\s*<input/g,
    '$1</div>\n                      <input'
  );

  fs.writeFileSync(filePath, content);
});

console.log('Fixed DOM');
