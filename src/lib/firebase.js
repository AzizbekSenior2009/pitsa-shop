import { initializeApp, getApps } from 'firebase/app';
import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { addDoc, collection, getDocs, getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const isConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

let app = null;
let auth = null;
let db = null;

if (isConfigured) {
  app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
}

export const firebaseReady = isConfigured;

export const loginWithEmail = async (email, password) => {
  if (!firebaseReady) {
    return { user: { email, displayName: email.split('@')[0] } };
  }
  const result = await signInWithEmailAndPassword(auth, email, password);
  return result;
};

export const registerWithEmail = async (email, password) => {
  if (!firebaseReady) {
    return { user: { email, displayName: email.split('@')[0] } };
  }
  const result = await createUserWithEmailAndPassword(auth, email, password);
  return result;
};

export const loginWithGoogle = async () => {
  if (!firebaseReady) {
    return { user: { email: 'demo@pitsa.app', displayName: 'Guest' } };
  }
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  return result;
};

export const resetPassword = async (email) => {
  if (!firebaseReady) {
    return { ok: true };
  }
  await sendPasswordResetEmail(auth, email);
  return { ok: true };
};

export const logout = async () => {
  if (!firebaseReady) {
    return;
  }
  await signOut(auth);
};

export const watchAuth = (callback) => {
  if (!firebaseReady) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
};

export const saveOrderToFirebase = async (order) => {
  if (!firebaseReady || !db) {
    return { ok: false, mode: 'demo' };
  }
  const docRef = await addDoc(collection(db, 'orders'), {
    ...order,
    createdAt: new Date().toISOString(),
  });
  return { ok: true, id: docRef.id };
};

export const fetchOrdersFromFirebase = async () => {
  if (!firebaseReady || !db) {
    return [];
  }
  const snapshot = await getDocs(collection(db, 'orders'));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const sendTelegramAlert = async (message) => {
  const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
  const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return { ok: false, mode: 'demo', reason: 'missing-config' };
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: message, disable_web_page_preview: true }),
    });
    const data = await response.json();

    if (!response.ok || !data.ok) {
      throw new Error(data.description || 'Telegram request failed');
    }

    return { ok: true, mode: 'telegram' };
  } catch (error) {
    console.error('Telegram alert failed:', error);
    return { ok: false, mode: 'telegram', reason: error.message };
  }
};
