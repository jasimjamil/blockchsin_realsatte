// Off-chain data: property applications, photos and display details.
// The blockchain stays the source of truth for owner, history, document
// hash and sale price. This store only keeps the extras.
//
// Uses Firebase (Firestore + Storage) when configured in .env, otherwise the
// browser's localStorage so the demo also works without any setup.
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { db, storage, FIREBASE_ENABLED } from "../firebase";

export const STORE_MODE = FIREBASE_ENABLED ? "firebase" : "local";

// ---------- helpers ----------

const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

/** Shrinks a photo so it fits comfortably in localStorage. */
const compressImage = async (file, maxSize = 900, quality = 0.72) => {
  const dataUrl = await readFileAsDataUrl(file);
  const img = await new Promise((resolve, reject) => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = reject;
    i.src = dataUrl;
  });
  const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", quality);
};

const sortNewestFirst = (items) => items.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));

// ---------- localStorage backend ----------

const LS_APPS = "milkiyat.applications";
const LS_PROPS = "milkiyat.properties";
const lsRead = (key) => JSON.parse(localStorage.getItem(key) || "{}");
const lsWrite = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    throw new Error("Browser storage is full. Use smaller photos or set up Firebase.");
  }
};

const local = {
  async createApplication(data, { photo, deed }) {
    const id = "APP-" + Date.now().toString(36).toUpperCase();
    const photoUrl = photo ? await compressImage(photo) : "";
    // Keep the deed file only if it's small, the hash is what matters.
    const deedUrl = deed && deed.size < 1.2 * 1024 * 1024 ? await readFileAsDataUrl(deed) : "";
    const apps = lsRead(LS_APPS);
    apps[id] = { ...data, id, photoUrl, deedUrl, status: "pending", createdAtMs: Date.now() };
    lsWrite(LS_APPS, apps);
    return id;
  },
  async listApplications() {
    return sortNewestFirst(Object.values(lsRead(LS_APPS)));
  },
  async updateApplication(id, patch) {
    const apps = lsRead(LS_APPS);
    apps[id] = { ...apps[id], ...patch };
    lsWrite(LS_APPS, apps);
  },
  async saveProperty(tokenId, data) {
    const props = lsRead(LS_PROPS);
    props[tokenId] = { ...props[tokenId], ...data };
    lsWrite(LS_PROPS, props);
  },
  async getProperty(tokenId) {
    return lsRead(LS_PROPS)[tokenId] || null;
  },
};

// ---------- Firebase backend ----------

const uploadFile = async (path, file) => {
  const r = ref(storage, path);
  await uploadBytes(r, file);
  return getDownloadURL(r);
};

const firebase = {
  async createApplication(data, { photo, deed }) {
    const docRef = await addDoc(collection(db, "applications"), {
      ...data,
      status: "pending",
      photoUrl: "",
      deedUrl: "",
      createdAt: serverTimestamp(),
      createdAtMs: Date.now(),
    });
    const patch = {};
    if (photo) patch.photoUrl = await uploadFile(`applications/${docRef.id}/photo-${photo.name}`, photo);
    if (deed) patch.deedUrl = await uploadFile(`applications/${docRef.id}/deed-${deed.name}`, deed);
    if (Object.keys(patch).length) await updateDoc(docRef, patch);
    return docRef.id;
  },
  async listApplications() {
    const snap = await getDocs(collection(db, "applications"));
    return sortNewestFirst(snap.docs.map((d) => ({ ...d.data(), id: d.id })));
  },
  async updateApplication(id, patch) {
    await updateDoc(doc(db, "applications", id), patch);
  },
  async saveProperty(tokenId, data) {
    await setDoc(doc(db, "properties", String(tokenId)), data, { merge: true });
  },
  async getProperty(tokenId) {
    const snap = await getDoc(doc(db, "properties", String(tokenId)));
    return snap.exists() ? snap.data() : null;
  },
};

const backend = FIREBASE_ENABLED ? firebase : local;

export const createApplication = (data, files) => backend.createApplication(data, files);
export const listApplications = () => backend.listApplications();
export const updateApplication = (id, patch) => backend.updateApplication(id, patch);
export const saveOffchainProperty = (tokenId, data) => backend.saveProperty(tokenId, data);
export const getOffchainProperty = async (tokenId) => {
  try {
    return await backend.getProperty(tokenId);
  } catch {
    return null;
  }
};
