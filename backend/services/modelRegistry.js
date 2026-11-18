/**
 * CodeLab AI — Centralized AI Model Registry
 */

export const MODEL_REGISTRY = {
  'openai/gpt-oss-20b': {
    id: 'openai/gpt-oss-20b',
    displayName: 'GPT-OSS 20B (Default)',
    description: 'Fast, efficient code generation, inline refactoring, and AST transformations.',
    contextWindow: 128000,
    maxOutputTokens: 8192,
    tier: 'default',
    isDefault: true,
    active: true,
    capabilities: [
      'code_generation',
      'code_explanation',
      'refactoring',
      'debugging',
      'unit_tests',
      'react_components',
      'javascript_typescript'
    ]
  },
  'openai/gpt-oss-120b': {
    id: 'openai/gpt-oss-120b',
    displayName: 'GPT-OSS 120B (Deep Reasoning)',
    description: 'Heavy multi-file code synthesis, root-cause debugging, and algorithmic optimization.',
    contextWindow: 128000,
    maxOutputTokens: 8192,
    tier: 'advanced',
    isDefault: false,
    active: true,
    capabilities: [
      'complex_architecture',
      'system_design',
      'deep_debugging',
      'algorithm_optimization',
      'security_analysis'
    ]
  },
  'qwen/qwen3.8-27b': {
    id: 'qwen/qwen3.8-27b',
    displayName: 'Qwen 3.8 27B (Preview)',
    description: 'Optional preview coding specialist model with competitive code completions.',
    contextWindow: 32768,
    maxOutputTokens: 4096,
    tier: 'preview',
    isDefault: false,
    active: true,
    capabilities: [
      'code_generation',
      'syntax_translation',
      'test_generation'
    ]
  }
};

export const DEFAULT_MODEL_ID = 'openai/gpt-oss-20b';

export const validateAndGetModel = (requestedModelId) => {
  if (!requestedModelId || !MODEL_REGISTRY[requestedModelId]) {
    return MODEL_REGISTRY[DEFAULT_MODEL_ID];
  }
  const model = MODEL_REGISTRY[requestedModelId];
  if (!model.active) {
    return MODEL_REGISTRY[DEFAULT_MODEL_ID];
  }
  return model;
};

export const listAllModels = () => {
  return Object.values(MODEL_REGISTRY);
};

export default {
  MODEL_REGISTRY,
  DEFAULT_MODEL_ID,
  validateAndGetModel,
  listAllModels
};
