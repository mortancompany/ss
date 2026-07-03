const fs = require('fs');

const dir = './src/components/apps/';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const filePath = dir + file;
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Clean all occurrences of " pb-10 sm:pb-16 lg:pb-20"
  content = content.replace(/ pb-10 sm:pb-16 lg:pb-20/g, '');
  
  // Standardize the container padding to px-6 sm:px-10 py-10
  content = content.replace(/p-6 sm:p-10/g, 'px-6 sm:px-10 py-10');
  
  fs.writeFileSync(filePath, content);
});
console.log('All files updated.');
