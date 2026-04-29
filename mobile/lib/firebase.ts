/**
 * Firebase is used for Authentication only (client sign-in, ID token for the API).
 * App data is on the Nest API + PostgreSQL, not Firestore/RTDB.
 */
import { getApp, getApps, initializeApp, type FirebaseApp, type FirebaseOptions } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

function getOptionsFromEnv(): Partial<FirebaseOptions> & { apiKey?: string } {
  return {
    apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
  };
}

/**
 * Returns the default Firebase app when EXPO_PUBLIC_FIREBASE_* env vars are set, otherwise null.
 * Use with `getAuth(getFirebaseApp()!)` and a sign-in method (e.g. Google, phone) from `firebase/auth`.
 */
export function getFirebaseApp(): FirebaseApp | null {
  const o = getOptionsFromEnv();
  if (!o.apiKey) return null;
  if (getApps().length) return getApp();
  return initializeApp(o as FirebaseOptions);
}

export function getFirebaseAuth(): Auth | null {
  const app = getFirebaseApp();
  return app ? getAuth(app) : null;
}
