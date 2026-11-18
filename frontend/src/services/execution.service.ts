import { 
  collection, 
  doc, 
  setDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  limit, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { ExecutionSession } from '../types/firebase';
import { logActivity } from './activity.service';

export const recordExecution = async (
  roomId: string,
  data: {
    userId: string;
    userName?: string;
    status: 'running' | 'success' | 'error';
    exitCode: number | null;
    durationMs: number;
    outputSnippet?: string;
  }
): Promise<string> => {
  if (!roomId) return '';
  const colRef = collection(db, 'rooms', roomId, 'executionSessions');
  const docRef = doc(colRef);
  const sessionId = docRef.id;

  const session: ExecutionSession = {
    sessionId,
    roomId,
    userId: data.userId,
    userName: data.userName,
    status: data.status,
    exitCode: data.exitCode,
    durationMs: data.durationMs,
    outputSnippet: data.outputSnippet?.slice(0, 500) || '',
    createdAt: serverTimestamp()
  };

  await setDoc(docRef, session);

  if (data.status === 'success' || data.status === 'error') {
    await logActivity(roomId, {
      type: 'code_execute',
      userId: data.userId,
      userName: data.userName || 'Developer',
      description: `executed code in WebContainers (${data.durationMs}ms, exit: ${data.exitCode})`
    });
  }

  return sessionId;
};

export const subscribeToExecutions = (
  roomId: string,
  callback: (sessions: ExecutionSession[]) => void
) => {
  if (!roomId) {
    callback([]);
    return () => {};
  }

  const q = query(
    collection(db, 'rooms', roomId, 'executionSessions'),
    orderBy('createdAt', 'desc'),
    limit(20)
  );

  return onSnapshot(q, (snapshot) => {
    const list: ExecutionSession[] = [];
    snapshot.forEach(snap => {
      list.push(snap.data() as ExecutionSession);
    });
    callback(list);
  }, (err) => {
    console.warn(`[Firestore] subscribeToExecutions error:`, err);
    callback([]);
  });
};

export default {
  recordExecution,
  subscribeToExecutions
};
