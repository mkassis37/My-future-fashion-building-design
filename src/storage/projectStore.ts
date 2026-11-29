import { openDB } from 'idb';
import type { DesignProject } from './projectTypes';
const DB_NAME = 'my-future-design';
const STORE = 'projects';
const dbPromise = openDB(DB_NAME, 1, {
  upgrade(db) {
    if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
  }
});
export async function saveProject(project: DesignProject) {
  const db = await dbPromise;
  await db.put(STORE, { ...project, updatedAt: Date.now() });
}
export async function getProject(id: string) {
  const db = await dbPromise;
  return db.get(STORE, id) as Promise<DesignProject | undefined>;
}
export async function listProjects() {
  const db = await dbPromise;
  return db.getAll(STORE) as Promise<DesignProject[]>;
}
export async function deleteProject(id: string) {
  const db = await dbPromise;
  await db.delete(STORE, id);
}