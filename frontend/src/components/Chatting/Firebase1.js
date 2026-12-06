import { initializeApp } from "firebase/app";

import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_CHAT_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_CHAT_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_CHAT_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_CHAT_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_CHAT_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_CHAT_APP_ID,
};

const app1 = initializeApp(firebaseConfig, "app1");
const storage = getStorage(app1);
export const db = getFirestore(app1);
export { storage };
