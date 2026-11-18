import * as Y from 'yjs';
import { createOrUpdateFile } from './file.service';

/**
 * Yjs Collaborative CRDT Synchronization Manager
 * Maintains in-memory Y.Doc instances for concurrent editing without writing every keystroke to Firestore.
 * Automatically merges peer updates and debounces snapshots back to Firestore.
 */

class CollaborativeDocManager {
  private docs: Map<string, Y.Doc> = new Map();
  private debounceTimers: Map<string, any> = new Map();

  public getOrCreateDoc(roomId: string, fileName: string, initialContent = ''): Y.Doc {
    const key = `${roomId}:${fileName}`;
    if (this.docs.has(key)) {
      return this.docs.get(key)!;
    }

    const doc = new Y.Doc();
    const ytext = doc.getText('codelab-content');
    if (initialContent) {
      ytext.insert(0, initialContent);
    }

    this.docs.set(key, doc);
    return doc;
  }

  public getText(roomId: string, fileName: string): Y.Text {
    const doc = this.getOrCreateDoc(roomId, fileName);
    return doc.getText('codelab-content');
  }

  public updateDocFromFirestore(roomId: string, fileName: string, remoteContent: string) {
    const doc = this.getOrCreateDoc(roomId, fileName);
    const ytext = doc.getText('codelab-content');
    const current = ytext.toString();

    if (current !== remoteContent) {
      doc.transact(() => {
        ytext.delete(0, current.length);
        ytext.insert(0, remoteContent);
      }, 'remote-firestore-sync');
    }
  }

  public scheduleSnapshotPersistence(
    roomId: string, 
    fileName: string, 
    content: string, 
    userId: string,
    delayMs = 1500
  ) {
    const key = `${roomId}:${fileName}`;
    if (this.debounceTimers.has(key)) {
      clearTimeout(this.debounceTimers.get(key));
    }

    const timer = setTimeout(async () => {
      try {
        await createOrUpdateFile(roomId, { name: fileName, content }, userId);
        this.debounceTimers.delete(key);
      } catch (err) {
        console.warn(`[Yjs Provider] Error persisting snapshot for ${fileName}:`, err);
      }
    }, delayMs);

    this.debounceTimers.set(key, timer);
  }

  public destroyDoc(roomId: string, fileName: string) {
    const key = `${roomId}:${fileName}`;
    if (this.debounceTimers.has(key)) {
      clearTimeout(this.debounceTimers.get(key));
      this.debounceTimers.delete(key);
    }
    const doc = this.docs.get(key);
    if (doc) {
      doc.destroy();
      this.docs.delete(key);
    }
  }
}

export const collaborativeDocManager = new CollaborativeDocManager();
export default collaborativeDocManager;
