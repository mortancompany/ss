const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/components/apps');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // 1. Add assistantId, appName props if not present
  content = content.replace(/const (\w+) = \(\{ ([^}]*onConversationCreated[^}]*) \}\) => \{/, 
  (match, compName, innerProps) => {
    if (!innerProps.includes('assistantId')) {
      return `const ${compName} = ({ assistantId, appName, ${innerProps} }) => {`;
    }
    return match;
  });
  
  // 2. Replace conversation_id: 'temp_...' with something that triggers auto-creation
  // We will let backend create it, BUT we need the conversation_id to be unique.
  // Actually, wait, if the conversation_id is random ('temp_' + Date.now()), we shouldn't send 'temp_' because we want real persistence.
  // Let's replace conversation_id: 'temp_..._' + Date.now() with 
  // conversation_id: 'app_' + Date.now()
  // And add assistant_id: assistantId, title: appName
  
  // Find axios.post to /api/assistant/chat
  content = content.replace(/const res = await axios\.post\(\`\$\{process\.env\.REACT_APP_BACKEND_URL\}\/api\/assistant\/chat\`, \{\s*conversation_id:\s*'temp_[^']+' \+ Date\.now\(\),\s*message:(.*?)\s*\}, \{\s*withCredentials:\s*true\s*\}\);/gs, 
  (match, messageContent) => {
    return `const convId = 'app_' + Date.now();
      const res = await axios.post(\`\${process.env.REACT_APP_BACKEND_URL}/api/assistant/chat\`, {
        conversation_id: convId,
        assistant_id: assistantId,
        title: appName || 'Uygulama Sohbeti',
        message: ${messageContent.trim()}
      }, { withCredentials: true });
      if (onConversationCreated) onConversationCreated(convId, false);`;
  });

  fs.writeFileSync(filePath, content, 'utf8');
});

console.log('Done replacement');
