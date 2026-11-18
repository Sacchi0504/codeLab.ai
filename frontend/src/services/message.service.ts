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
import { RoomMessage } from '../types/firebase';

export const sendMessage = async (
  roomId: string,
  data: {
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
    type?: 'chat' | 'system' | 'ai_share';
  }
): Promise<string> => {
  const messagesCol = collection(db, 'rooms', roomId, 'messages');
  const msgDoc = doc(messagesCol);
  const messageId = msgDoc.id;

  const newMessage: RoomMessage = {
    messageId,
    roomId,
    senderId: data.senderId,
    senderName: data.senderName,
    senderEmail: data.senderEmail,
    senderAvatar: data.senderAvatar,
    message: data.message.trim(),
    snippet: data.snippet || null,
    type: data.type || 'chat',
    createdAt: serverTimestamp()
  };

  await setDoc(msgDoc, newMessage);
  return messageId;
};

export const subscribeToMessages = (
  roomId: string,
  callback: (messages: RoomMessage[]) => void,
  limitCount = 100
) => {
  if (!roomId) {
    callback([]);
    return () => {};
  }

  const q = query(
    collection(db, 'rooms', roomId, 'messages'),
    orderBy('createdAt', 'asc'),
    limit(limitCount)
  );

  return onSnapshot(q, (snapshot) => {
    const list: RoomMessage[] = [];
    snapshot.forEach(snap => {
      list.push(snap.data() as RoomMessage);
    });
    callback(list);
  }, (err) => {
    console.warn(`[Firestore] subscribeToMessages error on ${roomId}:`, err);
    callback([]);
  });
};

export default {
  sendMessage,
  subscribeToMessages
};
