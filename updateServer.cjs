const fs = require('fs');

let serverCode = fs.readFileSync('server.ts', 'utf8');

// 1. Add apiUsage state and update function
const stateInject = `
interface ApiUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_cost_usd: number;
  total_requests: number;
}
let apiUsage: ApiUsage = {
  prompt_tokens: 0,
  completion_tokens: 0,
  total_cost_usd: 0,
  total_requests: 0
};

function updateApiUsage(usageMetadata?: any) {
  if (!usageMetadata) return;
  apiUsage.total_requests += 1;
  apiUsage.prompt_tokens += usageMetadata.promptTokenCount || 0;
  apiUsage.completion_tokens += usageMetadata.candidatesTokenCount || 0;
  
  // Approximate cost for gemini-2.5-flash
  const promptCost = (usageMetadata.promptTokenCount || 0) * (0.075 / 1000000);
  const completionCost = (usageMetadata.candidatesTokenCount || 0) * (0.30 / 1000000);
  apiUsage.total_cost_usd += (promptCost + completionCost);
  // save is handled by other operations
}
`;

if (!serverCode.includes('interface ApiUsage')) {
  serverCode = serverCode.replace(
    'const users = new Map<string, User>();',
    stateInject + '\nconst users = new Map<string, User>();'
  );
}

// 2. Add to loadDb and saveDb
if (!serverCode.includes('if (data.apiUsage)')) {
  serverCode = serverCode.replace(
    'if (data.activityLogs) activityLogs.push(...data.activityLogs);',
    'if (data.activityLogs) activityLogs.push(...data.activityLogs);\n      if (data.apiUsage) apiUsage = data.apiUsage;'
  );
  
  serverCode = serverCode.replace(
    'activityLogs',
    'activityLogs,\n    apiUsage'
  );
}

// 3. Intercept generateContent 1
// Chat Assistant (line ~1302)
serverCode = serverCode.replace(
  /const response = await ai\.models\.generateContent\(\{[\s\S]*?\}\);([\s\S]*?)replyText = response\.text/,
  `const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
          config: {
            systemInstruction: config.system_prompt
          }
        });
        updateApiUsage(response.usageMetadata);$1replyText = response.text`
);

// Intercept generateContent 2
// Summarizer (line ~1370)
serverCode = serverCode.replace(
  /const response = await ai\.models\.generateContent\(\{[\s\S]*?\}\);([\s\S]*?)return response\.text/,
  `const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: text,
        config: { systemInstruction }
      });
      updateApiUsage(response.usageMetadata);$1return response.text`
);

// Intercept generateContent 3
// TTS (line ~1611)
serverCode = serverCode.replace(
  /const response = await ai\.models\.generateContent\(\{[\s\S]*?\}\);([\s\S]*?)const inlineData = response\.candidates\?\.\[0\]\?\.message\?\.content\?\.parts\?\.\[0\]\?\.inlineData/,
  `const response = await ai.models.generateContent({
          model: "gemini-3.1-flash-tts-preview",
          contents: [{ parts: [{ text: \`Say cheerfully: \$\{text\}\` }] }],
          config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: {
                  voiceName: "Aoede",
                }
              }
            }
          }
        });
        updateApiUsage(response.usageMetadata);$1const inlineData = response.candidates?.[0]?.message?.content?.parts?.[0]?.inlineData`
);

// 4. Expose in /api/admin/stats
if (!serverCode.includes('api_usage: apiUsage')) {
  serverCode = serverCode.replace(
    'total_users: totalUsers,',
    'api_usage: apiUsage,\n      total_users: totalUsers,'
  );
}

fs.writeFileSync('server.ts', serverCode);
console.log('Patched server.ts successfully');
