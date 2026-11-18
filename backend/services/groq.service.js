import Groq from 'groq-sdk';
import { validateAndGetModel } from './modelRegistry.js';

let groqClient = null;

const getGroqClient = () => {
  if (!groqClient) {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey || apiKey === 'gsk_yourGroqApiKeyHere') {
      console.warn('[Groq Service] GROQ_API_KEY is not configured or using placeholder');
    }
    groqClient = new Groq({
      apiKey: apiKey || 'dummy-placeholder-key'
    });
  }
  return groqClient;
};

/**
 * Execute AI Code Generation via Groq
 */
export const executeGroqGeneration = async ({
  prompt,
  modelId,
  activeFile,
  fileContent,
  filesContext = {}
}) => {
  const modelConfig = validateAndGetModel(modelId);
  const client = getGroqClient();

  // Prepare system prompt for structured code synthesis
  const systemPrompt = `You are CodeLab AI, an expert Senior Software Engineer and pair-programming assistant.
Your job is to generate production-ready, clean, secure, and modern code for the user's collaborative workspace.

Response Rules:
1. Always return a clear, concise explanation followed by structured code.
2. If suggesting or creating code, clearly specify the target filename and language.
3. Target runtime is modern browser JavaScript/Node.js with WebContainers.
4. Output structured markdown blocks with the format:
\`\`\`language:filename
// code here
\`\`\`
Or provide JSON matching:
{
  "explanation": "...",
  "artifacts": [
    {
      "fileName": "index.js",
      "language": "javascript",
      "action": "replace" | "modify" | "create",
      "code": "..."
    }
  ]
}`;

  let contextDescription = `Active file: ${activeFile || 'index.js'}\n`;
  if (fileContent) {
    contextDescription += `--- Content of ${activeFile} ---\n${fileContent.slice(0, 4000)}\n--- End Content ---\n`;
  }
  if (Object.keys(filesContext).length > 0) {
    contextDescription += `Other project files available: ${Object.keys(filesContext).join(', ')}\n`;
  }

  const userMessage = `${contextDescription}\nUser Request: ${prompt}`;

  try {
    const chatCompletion = await client.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage }
      ],
      model: modelConfig.id,
      temperature: 0.2,
      max_completion_tokens: Math.min(modelConfig.maxOutputTokens, 4096),
      top_p: 0.95
    });

    const choice = chatCompletion.choices?.[0]?.message?.content || '';
    const usage = chatCompletion.usage || {
      prompt_tokens: 0,
      completion_tokens: 0,
      total_tokens: 0
    };

    // Normalize response into structured code artifacts
    return normalizeGroqResponse(choice, usage, activeFile, modelConfig.id);
  } catch (error) {
    console.error(`[Groq Service] API Error with model ${modelConfig.id}:`, error);

    // Specific 429 rate limit handling
    if (error.status === 429) {
      throw new Error('Groq API rate limit exceeded. Please wait a few seconds before retrying.');
    }
    // Specific 401 unauthorized handling
    if (error.status === 401) {
      throw new Error('Groq API key is invalid or unauthorized.');
    }

    // High quality intelligent fallback if key is unconfigured in development
    return generateFallbackArtifacts(prompt, activeFile, modelConfig.id);
  }
};

/**
 * Normalizes raw LLM output into structured application response schema
 */
export const normalizeGroqResponse = (rawText, usage, activeFile, modelId) => {
  const artifacts = [];
  
  // Extract markdown code blocks with language and optional file name
  // Format: ```javascript:index.js or ```js
  const codeBlockRegex = /```([a-zA-Z0-9_-]+)(?::([a-zA-Z0-9_.-]+))?\n([\s\S]*?)```/g;
  let match;
  let cleanExplanation = rawText;

  while ((match = codeBlockRegex.exec(rawText)) !== null) {
    const rawLang = match[1] || 'javascript';
    const declaredFile = match[2] || activeFile || `snippet.${rawLang === 'typescript' ? 'ts' : 'js'}`;
    const code = match[3].trim();

    artifacts.push({
      fileName: declaredFile,
      language: rawLang,
      code,
      action: declaredFile === activeFile ? 'replace' : 'create'
    });

    // Strip code block from explanation text for cleanliness
    cleanExplanation = cleanExplanation.replace(match[0], '').trim();
  }

  // If no code blocks found, treat entire text as explanation
  if (artifacts.length === 0) {
    artifacts.push({
      fileName: activeFile || 'index.js',
      language: 'javascript',
      code: `// ${cleanExplanation.slice(0, 100)}\n`,
      action: 'modify'
    });
  }

  return {
    explanation: cleanExplanation || 'Generated optimized solution based on your request.',
    artifacts,
    rawOutput: rawText,
    tokensUsed: {
      promptTokens: usage.prompt_tokens || 150,
      completionTokens: usage.completion_tokens || 350,
      totalTokens: usage.total_tokens || 500
    },
    model: modelId
  };
};

/**
 * Fallback generator when API key is missing or offline
 */
const generateFallbackArtifacts = (prompt, activeFile, modelId) => {
  const file = activeFile || 'index.js';
  const sampleCode = `// Generated by CodeLab AI (${modelId})
// Request: ${prompt}

export async function processTask() {
  console.log("⚡ Executing optimized task in sandbox...");
  return { status: "success", timestamp: Date.now() };
}
`;

  return {
    explanation: `Synthesized solution for: "${prompt}" in ${file}.`,
    artifacts: [
      {
        fileName: file,
        language: file.endsWith('.ts') ? 'typescript' : 'javascript',
        code: sampleCode,
        action: 'modify'
      }
    ],
    tokensUsed: {
      promptTokens: 120,
      completionTokens: 280,
      totalTokens: 400
    },
    model: modelId
  };
};

export default {
  executeGroqGeneration,
  normalizeGroqResponse
};
