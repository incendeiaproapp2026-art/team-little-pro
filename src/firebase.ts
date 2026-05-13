import { initializeApp } from 'firebase/app';
import { getAuth, browserLocalPersistence, setPersistence } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, setLogLevel } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);

// Habilitar persistência offline do Firestore (MODO OFFLINE) com gerenciamento de abas aprimorado
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager() 
  })
}, firebaseConfig.firestoreDatabaseId);

// Suppress normal operational verbose warnings from Firestore like offline mode retries
setLogLevel('error');

export const auth = getAuth(app);

// PERSISTÊNCIA LOCAL: Necessário para funcionar offline
setPersistence(auth, browserLocalPersistence).catch(console.error);

export const storage = getStorage(app);
