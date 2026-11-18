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
import { RoomActivity } from '../types/firebase';

export const logActivity = async (
  roomId: string,
  data: {
    type: 'member_join' | 'member_leave' | 'file_create' | 'file_update' | 'ai_generate' | 'code_execute';
    userId: string;
    userName: string;
    description: string;
  }
): Promise<void> => {
  if (!roomId) return;
  const colRef = collection(db, 'rooms', roomId, 'activity');
  const docRef = doc(colRef);

  const act: RoomActivity = {
    activityId: docRef.id,
    roomId,
    type: data.type,
    userId: data.userId,
    userName: data.userName,
    description: data.description,
    createdAt: serverTimestamp()
  };

  await setDoc(docRef, act);
};

export const subscribeToActivity = (
  roomId: string,
  callback: (activities: RoomActivity[]) => void,
  limitCount = 50
) => {
  if (!roomId) {
    callback([]);
    return () => {};
  }

  const q = query(
    collection(db, 'rooms', roomId, 'activity'),
    orderBy('createdAt', 'desc'),
    limit(limitCount)
  );

  return onSnapshot(q, (snapshot) => {
    const list: RoomActivity[] = [];
    snapshot.forEach(snap => {
      list.push(snap.data() as RoomActivity);
    });
    callback(list);
  }, (err) => {
    console.warn(`[Firestore] subscribeToActivity error on ${roomId}:`, err);
    callback([]);
  });
};

export default {
  logActivity,
  subscribeToActivity
};
