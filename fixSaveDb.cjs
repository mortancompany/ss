const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf8');

const targetStr = `    transactions,
    activityLogs
  };`;

const replacement = `    transactions,
    activityLogs,
    apiUsage
  };`;

if (content.includes(targetStr)) {
  content = content.replace(targetStr, replacement);
  fs.writeFileSync('server.ts', content);
  console.log('Successfully added apiUsage to saveDb');
} else {
  console.log('Target string not found');
}
