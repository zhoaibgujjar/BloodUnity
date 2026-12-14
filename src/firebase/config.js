import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyBsgygevhX9Ei-A0-cdYQA4yEnoKGTL1iw',
  authDomain: 'bloodunity-2cf10.firebaseapp.com',
  projectId: 'bloodunity-2cf10',
  storageBucket: 'bloodunity-2cf10.firebasestorage.app',
  messagingSenderId: '1052933050715',
  appId: '1:1052933050715:web:7b720f3e2fa81686d34a7e',
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)