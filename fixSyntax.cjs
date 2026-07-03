const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf8');

const targetStr = `const activityLogs,
    apiUsage: Array<{
  timestamp: string;`;

const replacement = `const activityLogs: Array<{
  timestamp: string;`;

if (content.includes(targetStr)) {
  content = content.replace(targetStr, replacement);
  fs.writeFileSync('server.ts', content);
  console.log('Successfully fixed syntax');
} else {
  console.log('Target string not found');
}
