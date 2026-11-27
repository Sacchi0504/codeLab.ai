import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  deleteDoc, 
  onSnapshot, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { RoomFile } from '../types/firebase';
import { DEFAULT_FILES } from '../data/sampleFiles';

export const createOrUpdateFile = async (
  roomId: string,
  file: {
    name: string;
    path?: string;
    language?: string;
    content: string;
  },
  userId: string
): Promise<void> => {
  const fileId = encodeURIComponent(file.name.replace(/[/\\?%*:|"<>]/g, '_'));
  const fileRef = doc(db, 'rooms', roomId, 'files', fileId);
  let version = 1;
  try {
    const snap = await getDoc(fileRef);
    if (snap.exists()) {
      version = (snap.data().version || 1) + 1;
    }
  } catch (err) {
    console.warn('[file.service] getDoc offline fallback:', err);
  }

  const fileData: RoomFile = {
    fileId,
    name: file.name,
    path: file.path || `/${file.name}`,
    language: file.language || inferLanguage(file.name),
    content: file.content,
    version,
    updatedBy: userId,
    updatedAt: serverTimestamp()
  };

  await setDoc(fileRef, fileData, { merge: true });
};

export const subscribeToFiles = (
  roomId: string,
  callback: (filesMap: Record<string, RoomFile>) => void
) => {
  if (!roomId) {
    callback({});
    return () => {};
  }

  const filesCol = collection(db, 'rooms', roomId, 'files');
  return onSnapshot(filesCol, (snapshot) => {
    const filesMap: Record<string, RoomFile> = {};
    snapshot.forEach(docSnap => {
      const data = docSnap.data() as RoomFile;
      filesMap[data.name] = data;
    });
    callback(filesMap);
  }, (err) => {
    console.warn(`[Firestore] subscribeToFiles error on ${roomId}:`, err);
    callback({});
  });
};

export const deleteFile = async (roomId: string, fileName: string): Promise<void> => {
  const fileId = encodeURIComponent(fileName.replace(/[/\\?%*:|"<>]/g, '_'));
  const fileRef = doc(db, 'rooms', roomId, 'files', fileId);
  await deleteDoc(fileRef);
};

export const initializeDefaultProjectFiles = async (
  roomId: string,
  template = 'react-vite',
  userId: string
): Promise<void> => {
  const filesToCreate = { ...DEFAULT_FILES };

  for (const [fileName, fileInfo] of Object.entries(filesToCreate)) {
    const fileId = encodeURIComponent(fileName.replace(/[/\\?%*:|"<>]/g, '_'));
    const fileRef = doc(db, 'rooms', roomId, 'files', fileId);
    
    const fileData: RoomFile = {
      fileId,
      name: fileName,
      path: `/${fileName}`,
      language: fileInfo.language || inferLanguage(fileName),
      content: fileInfo.content,
      version: 1,
      updatedBy: userId,
      updatedAt: serverTimestamp()
    };
    await setDoc(fileRef, fileData);
  }
};

function inferLanguage(fileName: string): string {
  if (fileName.endsWith('.js') || fileName.endsWith('.mjs')) return 'javascript';
  if (fileName.endsWith('.jsx') || fileName.endsWith('.tsx')) return 'javascript';
  if (fileName.endsWith('.ts')) return 'typescript';
  if (fileName.endsWith('.css')) return 'css';
  if (fileName.endsWith('.json')) return 'json';
  if (fileName.endsWith('.md')) return 'markdown';
  if (fileName.endsWith('.html')) return 'html';
  return 'text';
}

export default {
  createOrUpdateFile,
  subscribeToFiles,
  deleteFile,
  initializeDefaultProjectFiles
};
