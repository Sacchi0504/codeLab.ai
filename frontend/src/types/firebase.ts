/**
 * CodeLab AI — Authoritative Firestore Data Models & Types
 */

export type RoomVisibility = 'public' | 'private';
export type RoomLanguage = 'javascript' | 'typescript' | 'html/css';
export type MemberRole = 'owner' | 'admin' | 'member' | 'viewer';
export type MemberPresenceStatus = 'online' | 'idle' | 'offline';

export interface UserProfile {
  userId: string; // Firebase Auth UID
  email: string;
  displayName: string;
  username: string;
  avatarUrl?: string;
  createdAt: any; // Firestore Timestamp
  updatedAt: any;
}

export interface Room {
  roomId: string;
  name: string;
  description: string;
  ownerId: string;
  ownerEmail?: string;
  ownerName?: string;
  language: RoomLanguage;
  visibility: RoomVisibility;
  template?: string;
  status: 'active' | 'archived';
  activeFile?: string;
  createdAt: any;
  updatedAt: any;
  lastActive: any;
  memberCount?: number;
}

export interface RoomMember {
  userId: string;
  email: string;
  displayName: string;
  role: MemberRole;
  avatarUrl?: string;
  joinedAt: any;
  lastSeen: any;
  status: MemberPresenceStatus;
  activeFile?: string;
  cursor?: {
    line: number;
    col: number;
    file?: string;
  };
  color?: string;
}

export interface RoomMessage {
  messageId: string;
  roomId: string;
  senderId: string;
  senderName: string;
  senderEmail: string;
  senderAvatar?: string;
  message: string;
  snippet?: {
    code: string;
    language: string;
    fileName?: string;
  } | null;
  type: 'chat' | 'system' | 'ai_share';
  createdAt: any;
}

export interface RoomFile {
  fileId: string;
  name: string;
  path: string;
  language: string;
  content: string;
  storageUrl?: string | null;
  version: number;
  updatedBy: string;
  updatedAt: any;
}

export type SupportedAIModel = 
  | 'openai/gpt-oss-20b' 
  | 'openai/gpt-oss-120b' 
  | 'qwen/qwen3.8-27b';

export interface AIArtifact {
  fileName: string;
  language: string;
  code: string;
  action: 'create' | 'modify' | 'replace';
}

export interface AIGeneration {
  generationId: string;
  roomId: string;
  userId: string;
  userName?: string;
  prompt: string;
  model: SupportedAIModel;
  status: 'pending' | 'completed' | 'failed';
  result?: {
    explanation: string;
    artifacts: AIArtifact[];
    rawOutput?: string;
  };
  error?: string;
  tokensUsed?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  createdAt: any;
}

export interface ExecutionSession {
  sessionId: string;
  roomId: string;
  userId: string;
  userName?: string;
  status: 'running' | 'success' | 'error';
  exitCode: number | null;
  durationMs: number;
  outputSnippet?: string;
  createdAt: any;
}

export interface RoomActivity {
  activityId: string;
  roomId: string;
  type: 'member_join' | 'member_leave' | 'file_create' | 'file_update' | 'ai_generate' | 'code_execute';
  userId: string;
  userName: string;
  description: string;
  createdAt: any;
}

export interface Invitation {
  inviteId: string;
  roomId: string;
  roomName: string;
  invitedEmail: string;
  role: 'member' | 'viewer';
  inviterId: string;
  inviterName?: string;
  status: 'pending' | 'accepted' | 'revoked';
  createdAt: any;
  expiresAt: any;
}

export interface AIUsageRecord {
  userId: string;
  monthlyTokens: number;
  requestCount: number;
  lastRequestAt: any;
}
