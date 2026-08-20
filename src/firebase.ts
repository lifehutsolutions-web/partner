import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

export interface FirebaseClientConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId: string;
}

// Check for user-provided custom Firebase config in localStorage (for instant setup without restarting servers)
const getSavedFirebaseConfig = (): FirebaseClientConfig | null => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem('lifehut_firebase_config');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.apiKey && parsed.projectId) {
      return parsed;
    }
  } catch (err) {
    console.warn('Could not parse saved Firebase config from storage:', err);
  }
  return null;
};

const customConfig = getSavedFirebaseConfig();

const envApiKey = import.meta.env.VITE_FIREBASE_API_KEY;
const envProjectId = import.meta.env.VITE_FIREBASE_PROJECT_ID;

const apiKey = customConfig?.apiKey || envApiKey || 'AIzaSyDemoPlaceholderKeyForLocalPreview123';
const projectId = customConfig?.projectId || envProjectId || 'lifehut-partner-portal';

const firebaseConfig: FirebaseClientConfig = {
  apiKey: apiKey,
  authDomain: customConfig?.authDomain || import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || `${projectId}.firebaseapp.com`,
  projectId: projectId,
  storageBucket: customConfig?.storageBucket || import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || `${projectId}.appspot.com`,
  messagingSenderId: customConfig?.messagingSenderId || import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '123456789012',
  appId: customConfig?.appId || import.meta.env.VITE_FIREBASE_APP_ID || '1:123456789012:web:abcdef123456',
};

export const isFirebaseConfigured = Boolean(
  (envApiKey && envProjectId && !envApiKey.includes('DemoPlaceholder')) ||
  (customConfig && customConfig.apiKey && customConfig.projectId && !customConfig.apiKey.includes('DemoPlaceholder'))
);

export const currentFirebaseProjectId = isFirebaseConfigured ? projectId : 'Demo Offline Project';

let app;
try {
  app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
} catch (error) {
  console.warn('Firebase initialization fallback notice:', error);
  app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig, 'fallback');
}

export const auth = getAuth(app);
export const db = getFirestore(app);

export const saveCustomFirebaseConfig = (config: FirebaseClientConfig) => {
  localStorage.setItem('lifehut_firebase_config', JSON.stringify(config));
  window.location.reload();
};

export const resetCustomFirebaseConfig = () => {
  localStorage.removeItem('lifehut_firebase_config');
  window.location.reload();
};

export default app;
