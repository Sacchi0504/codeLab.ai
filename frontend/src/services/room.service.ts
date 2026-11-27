import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  query, 
  where, 
  orderBy, 
  serverTimestamp,
  collectionGroup
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { Room, RoomMember, MemberPresenceStatus } from '../types/firebase';
import { initializeDefaultProjectFiles } from './file.service';
import { logActivity } from './activity.service';

const MEMBER_COLORS = ['#8B5CF6', '#38BDF8', '#34D399', '#F472B6', '#FBBF24', '#A78BFA'];

export const createRoom = async (
  owner: { uid: string; email: string; displayName?: string },
  data: {
    name: string;
    description?: string;
    language: 'javascript' | 'typescript' | 'html/css';
    visibility: 'public' | 'private';
    template?: string;
  }
): Promise<Room> => {
  const roomsCol = collection(db, 'rooms');
  const roomDocRef = doc(roomsCol);
  const roomId = roomDocRef.id;

  const newRoom: Room = {
    roomId,
    name: data.name.trim(),
    description: data.description?.trim() || 'Collaborative coding room',
    ownerId: owner.uid,
    ownerEmail: owner.email,
    ownerName: owner.displayName || owner.email.split('@')[0],
    language: data.language || 'javascript',
    visibility: data.visibility || 'private',
    template: data.template || 'react-vite',
    status: 'active',
    activeFile: 'index.js',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    lastActive: serverTimestamp(),
    memberCount: 1
  };

  await setDoc(roomDocRef, newRoom);

  // Add owner to members subcollection
  const memberRef = doc(db, 'rooms', roomId, 'members', owner.uid);
  const ownerMember: RoomMember = {
    userId: owner.uid,
    email: owner.email,
    displayName: owner.displayName || owner.email.split('@')[0],
    role: 'owner',
    avatarUrl: `https://api.dicebear.com/7.x/identicon/svg?seed=${owner.uid}`,
    joinedAt: serverTimestamp(),
    lastSeen: serverTimestamp(),
    status: 'online',
    activeFile: 'index.js',
    color: MEMBER_COLORS[0]
  };
  await setDoc(memberRef, ownerMember);

  // Initialize starter files inside rooms/{roomId}/files
  await initializeDefaultProjectFiles(roomId, data.template || 'react-vite', owner.uid);

  // Log activity
  await logActivity(roomId, {
    type: 'member_join',
    userId: owner.uid,
    userName: owner.displayName || owner.email.split('@')[0],
    description: `created the room`
  });

  return newRoom;
};

export const getRoom = async (roomId: string): Promise<Room | null> => {
  try {
    const roomRef = doc(db, 'rooms', roomId);
    const snap = await getDoc(roomRef);
    if (!snap.exists()) return null;
    return snap.data() as Room;
  } catch (err) {
    console.warn('[room.service] getRoom offline fallback:', err);
    return null;
  }
};

export const subscribeToRoom = (
  roomId: string, 
  callback: (room: Room | null) => void
) => {
  const roomRef = doc(db, 'rooms', roomId);
  return onSnapshot(roomRef, (snap) => {
    if (snap.exists()) {
      callback(snap.data() as Room);
    } else {
      callback(null);
    }
  }, (err) => {
    console.warn(`[Firestore] subscribeToRoom error on ${roomId}:`, err);
    callback(null);
  });
};

export const subscribeToPublicRooms = (
  callback: (rooms: Room[]) => void
) => {
  const q = query(
    collection(db, 'rooms'),
    where('visibility', '==', 'public'),
    where('status', '==', 'active'),
    orderBy('updatedAt', 'desc')
  );

  return onSnapshot(q, (snapshot) => {
    const list: Room[] = [];
    snapshot.forEach(docSnap => {
      list.push(docSnap.data() as Room);
    });
    callback(list);
  }, (err) => {
    console.warn('[Firestore] subscribeToPublicRooms error:', err);
    callback([]);
  });
};

export const subscribeToUserRooms = (
  userId: string,
  callback: (rooms: Room[]) => void
) => {
  if (!userId) {
    callback([]);
    return () => {};
  }

  const q = query(
    collection(db, 'rooms'),
    where('ownerId', '==', userId),
    orderBy('updatedAt', 'desc')
  );

  return onSnapshot(q, (snapshot) => {
    const list: Room[] = [];
    snapshot.forEach(docSnap => {
      list.push(docSnap.data() as Room);
    });
    callback(list);
  }, (err) => {
    console.warn(`[Firestore] subscribeToUserRooms error:`, err);
    callback([]);
  });
};

export const joinRoom = async (
  roomId: string,
  user: { uid: string; email: string; displayName?: string }
): Promise<void> => {
  const room = await getRoom(roomId);
  if (!room) {
    throw new Error('Room not found or invalid room code');
  }

  const memberRef = doc(db, 'rooms', roomId, 'members', user.uid);
  let memberExists = false;
  try {
    const existing = await getDoc(memberRef);
    memberExists = existing.exists();
  } catch (err) {
    console.warn('[room.service] member check offline fallback:', err);
  }

  if (!memberExists) {
    const colorIndex = Math.floor(Math.random() * MEMBER_COLORS.length);
    const newMember: RoomMember = {
      userId: user.uid,
      email: user.email,
      displayName: user.displayName || user.email.split('@')[0],
      role: 'member',
      avatarUrl: `https://api.dicebear.com/7.x/identicon/svg?seed=${user.uid}`,
      joinedAt: serverTimestamp(),
      lastSeen: serverTimestamp(),
      status: 'online',
      activeFile: room.activeFile || 'index.js',
      color: MEMBER_COLORS[colorIndex]
    };
    await setDoc(memberRef, newMember);

    // Update room lastActive and memberCount
    const roomRef = doc(db, 'rooms', roomId);
    await updateDoc(roomRef, {
      lastActive: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    await logActivity(roomId, {
      type: 'member_join',
      userId: user.uid,
      userName: user.displayName || user.email.split('@')[0],
      description: 'joined the room'
    });
  } else {
    // Reconnect existing member
    await updateDoc(memberRef, {
      status: 'online',
      lastSeen: serverTimestamp()
    });
  }
};

export const subscribeToMembers = (
  roomId: string,
  callback: (members: RoomMember[]) => void
) => {
  const membersCol = collection(db, 'rooms', roomId, 'members');
  return onSnapshot(membersCol, (snapshot) => {
    const members: RoomMember[] = [];
    snapshot.forEach(snap => {
      members.push(snap.data() as RoomMember);
    });
    callback(members);
  }, (err) => {
    console.warn(`[Firestore] subscribeToMembers error on ${roomId}:`, err);
    callback([]);
  });
};

export const updateMemberPresence = async (
  roomId: string,
  userId: string,
  presence: {
    status?: MemberPresenceStatus;
    activeFile?: string;
    cursor?: { line: number; col: number; file?: string };
  }
): Promise<void> => {
  if (!roomId || !userId) return;
  const memberRef = doc(db, 'rooms', roomId, 'members', userId);
  await updateDoc(memberRef, {
    ...presence,
    lastSeen: serverTimestamp()
  });
};

export const removeMember = async (roomId: string, userId: string): Promise<void> => {
  const memberRef = doc(db, 'rooms', roomId, 'members', userId);
  await deleteDoc(memberRef);
};

export const updateRoom = async (
  roomId: string, 
  data: Partial<Room>
): Promise<void> => {
  const roomRef = doc(db, 'rooms', roomId);
  await updateDoc(roomRef, {
    ...data,
    updatedAt: serverTimestamp()
  });
};

export const deleteRoom = async (roomId: string): Promise<void> => {
  const roomRef = doc(db, 'rooms', roomId);
  await deleteDoc(roomRef);
};

export default {
  createRoom,
  getRoom,
  subscribeToRoom,
  subscribeToPublicRooms,
  subscribeToUserRooms,
  joinRoom,
  subscribeToMembers,
  updateMemberPresence,
  removeMember,
  updateRoom,
  deleteRoom
};
