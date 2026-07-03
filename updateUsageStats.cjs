const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf8');

const targetStr = `  app.get("/api/admin/usage-stats", (req, res) => {
    return res.json({`;

const replacement = `  app.get("/api/admin/usage-stats", (req, res) => {
    return res.json({
      api_usage: apiUsage,`;

if (content.includes(targetStr)) {
  content = content.replace(targetStr, replacement);
  fs.writeFileSync('server.ts', content);
  console.log('Added api_usage to usage-stats!');
} else {
  console.log('Target string not found');
}
