import { 
  collection, 
  onSnapshot, 
  query, 
  orderBy, 
  limit 
} from 'firebase/firestore';
import { db } from '../config/firebase';
import axios from '../config/axios';
import { getAuthToken } from './auth.service';
import { AIGeneration, SupportedAIModel } from '../types/firebase';

export interface GenerateCodeParams {
  roomId: string;
  prompt: string;
  model?: SupportedAIModel;
  activeFile?: string;
  fileContent?: string;
  filesContext?: Record<string, string>;
}

export interface ModelMetadata {
  id: SupportedAIModel;
  displayName: string;
  description: string;
  contextWindow: number;
  maxOutputTokens: number;
  tier: 'default' | 'advanced' | 'preview';
  active: boolean;
}

export const generateAICode = async (params: GenerateCodeParams): Promise<AIGeneration> => {
  const token = await getAuthToken();
  if (!token) {
    throw new Error('You must be authenticated to request AI code generation.');
  }

  const response = await axios.post('/api/ai/generate', {
    roomId: params.roomId,
    prompt: params.prompt,
    model: params.model || 'openai/gpt-oss-20b',
    activeFile: params.activeFile,
    fileContent: params.fileContent,
    filesContext: params.filesContext
  }, {
    headers: {
      Authorization: `Bearer ${token}`
    },
    timeout: 60000 // 60s timeout handling
  });

  return response.data;
};

export const getAvailableModels = async (): Promise<ModelMetadata[]> => {
  try {
    const response = await axios.get('/api/ai/models');
    return response.data;
  } catch {
    // Standard centralized fallback matching registry
    return [
      {
        id: 'openai/gpt-oss-20b',
        displayName: 'GPT-OSS 20B (Default)',
        description: 'Low-latency code generation & quick refactors',
        contextWindow: 128000,
        maxOutputTokens: 8192,
        tier: 'default',
        active: true
      },
      {
        id: 'openai/gpt-oss-120b',
        displayName: 'GPT-OSS 120B (Deep Reasoning)',
        description: 'High-capability multi-file debugging & architecture synthesis',
        contextWindow: 128000,
        maxOutputTokens: 8192,
        tier: 'advanced',
        active: true
      },
      {
        id: 'qwen/qwen3.8-27b',
        displayName: 'Qwen 3.8 27B (Preview)',
        description: 'Experimental coding specialist model',
        contextWindow: 32768,
        maxOutputTokens: 4096,
        tier: 'preview',
        active: true
      }
    ];
  }
};

export const subscribeToAIGenerations = (
  roomId: string,
  callback: (generations: AIGeneration[]) => void
) => {
  if (!roomId) {
    callback([]);
    return () => {};
  }

  const q = query(
    collection(db, 'rooms', roomId, 'aiGenerations'),
    orderBy('createdAt', 'desc'),
    limit(30)
  );

  return onSnapshot(q, (snapshot) => {
    const list: AIGeneration[] = [];
    snapshot.forEach(snap => {
      list.push(snap.data() as AIGeneration);
    });
    callback(list);
  }, (err) => {
    console.warn(`[Firestore] subscribeToAIGenerations error:`, err);
    callback([]);
  });
};

export default {
  generateAICode,
  getAvailableModels,
  subscribeToAIGenerations
};
