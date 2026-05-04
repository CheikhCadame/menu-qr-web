import { initializeApp, getApps, getApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

// ⚠️ Remplacer par vos clés Firebase (console.firebase.google.com)
const firebaseConfig = {
  apiKey:            process.env.NEXT_PUBLIC_FIREBASE_API_KEY            ?? 'demo-api-key',
  authDomain:        process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN        ?? 'demo.firebaseapp.com',
  projectId:         process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID         ?? 'menu-qr-senegal',
  storageBucket:     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET     ?? 'menu-qr-senegal.appspot.com',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '000000000000',
  appId:             process.env.NEXT_PUBLIC_FIREBASE_APP_ID              ?? '1:000000000000:web:000000000000',
}

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig)

export const db = getFirestore(app)

// Auth is loaded lazily to avoid build-time errors with placeholder keys
export const getAuthInstance = async () => {
  const { getAuth } = await import('firebase/auth')
  return getAuth(app)
}

export const getMessagingInstance = async () => {
  const { getMessaging, isSupported } = await import('firebase/messaging')
  if (await isSupported()) return getMessaging(app)
  return null
}

export default app
