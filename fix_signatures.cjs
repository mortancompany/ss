const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/components/apps');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Update the component signature
  // Most are 'const ComponentName = () => {' or 'const ComponentName = ({ onConversationCreated }) => {'
  content = content.replace(/const (\w+) = \(([^)]*)\) => \{/, 
  (match, compName, innerProps) => {
    let props = innerProps.trim();
    if (props === '') {
      return `const ${compName} = ({ assistantId, appName, onConversationCreated }) => {`;
    } else if (props.startsWith('{') && props.endsWith('}')) {
      let inner = props.slice(1, -1).trim();
      if (!inner.includes('assistantId')) inner += ', assistantId';
      if (!inner.includes('appName')) inner += ', appName';
      if (!inner.includes('onConversationCreated')) inner += ', onConversationCreated';
      return `const ${compName} = ({ ${inner} }) => {`;
    }
    return match; // fallback
  });

  fs.writeFileSync(filePath, content, 'utf8');
});

console.log('Fixed component signatures');
