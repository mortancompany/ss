const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf8');

const targetStr = `        const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: text,
        config: { systemInstruction }
      });
      updateApiUsage(response.usageMetadata);
        updateApiUsage(response.usageMetadata);
        replyText = response.text || "Yanıta ulaşılamadı. Lütfen tekrar deneyin.";`;

const replacement = `        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
          config: {
            systemInstruction: config.system_prompt
          }
        });
        updateApiUsage(response.usageMetadata);
        replyText = response.text || "Yanıta ulaşılamadı. Lütfen tekrar deneyin.";`;

if (content.includes(targetStr)) {
  content = content.replace(targetStr, replacement);
  fs.writeFileSync('server.ts', content);
  console.log('Successfully fixed chat logic');
} else {
  console.log('Target string not found');
}
