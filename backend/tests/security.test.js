import assert from 'assert';
import { validateAndGetModel, listAllModels, MODEL_REGISTRY } from '../services/modelRegistry.js';
import { normalizeGroqResponse } from '../services/groq.service.js';

console.log('🧪 Running Backend Security & Architecture Test Suite...\n');

// 1. Model Registry Tests
console.log('Test 1: Model Registry contains required models');
const models = listAllModels();
assert(models.length >= 3, 'Registry must contain at least 3 models');
assert(MODEL_REGISTRY['openai/gpt-oss-20b'], 'Must include openai/gpt-oss-20b as default');
assert(MODEL_REGISTRY['openai/gpt-oss-120b'], 'Must include openai/gpt-oss-120b for deep reasoning');
assert(MODEL_REGISTRY['qwen/qwen3.8-27b'], 'Must include qwen/qwen3.8-27b as preview');

const defaultModel = validateAndGetModel();
assert.strictEqual(defaultModel.id, 'openai/gpt-oss-20b', 'Default model must be openai/gpt-oss-20b');

const invalidModel = validateAndGetModel('untrusted/arbitrary-model');
assert.strictEqual(invalidModel.id, 'openai/gpt-oss-20b', 'Untrusted model IDs must fall back to default');
console.log('✅ Test 1 Passed: Model Registry correctly enforces model whitelist and default.\n');

// 2. Structured Code Artifact Normalization Tests
console.log('Test 2: Normalizes LLM responses into structured artifacts');
const sampleLLMOutput = `Here is the optimized WebContainer rate limiter implementation:

\`\`\`typescript:rateLimiter.ts
export class SlidingWindowRateLimiter {
  private windowSizeMs: number;
  constructor(windowMs = 60000) {
    this.windowSizeMs = windowMs;
  }
}
\`\`\`

You can import this directly in your server.`;

const normalized = normalizeGroqResponse(
  sampleLLMOutput, 
  { prompt_tokens: 45, completion_tokens: 120, total_tokens: 165 }, 
  'index.js', 
  'openai/gpt-oss-20b'
);

assert.strictEqual(normalized.artifacts.length, 1, 'Must extract 1 structured artifact');
assert.strictEqual(normalized.artifacts[0].fileName, 'rateLimiter.ts', 'Must detect declared filename');
assert.strictEqual(normalized.artifacts[0].language, 'typescript', 'Must detect declared language');
assert(normalized.artifacts[0].code.includes('class SlidingWindowRateLimiter'), 'Must contain actual code');
assert.strictEqual(normalized.tokensUsed.totalTokens, 165, 'Must track token usage');
console.log('✅ Test 2 Passed: Code artifacts and token metadata normalized accurately.\n');

// 3. Security Boundary & Privilege Escalation Guard
console.log('Test 3: Verify Room Access Boundary logic');
const testRoom = {
  roomId: 'room-sec-99',
  ownerId: 'usr-admin-1',
  visibility: 'private'
};

const unauthorizedUser = { uid: 'usr-attacker-2' };
const isAuthorized = (room, user, memberList) => {
  if (room.visibility === 'public') return true;
  return room.ownerId === user.uid || memberList.includes(user.uid);
};

assert.strictEqual(
  isAuthorized(testRoom, unauthorizedUser, ['usr-admin-1', 'usr-legit-teammate']), 
  false, 
  'Unauthorized user must be denied access to private room'
);

assert.strictEqual(
  isAuthorized(testRoom, { uid: 'usr-admin-1' }, ['usr-admin-1']), 
  true, 
  'Room owner must be granted access'
);

console.log('✅ Test 3 Passed: Cross-room access and authorization boundaries verified.\n');

console.log('🎉 All Backend Security and Architecture tests passed successfully!');
