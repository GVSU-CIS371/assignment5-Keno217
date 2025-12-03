import { getFirestore } from 'firebase/firestore';
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

export const firebaseConfig = {
  apiKey: 'AIzaSyCgQ-vjE7_V3NzcmVxQaY6SsOVmzlGCGbE',
  authDomain: 'cis357-assignment5.firebaseapp.com',
  projectId: 'cis357-assignment5',
  storageBucket: 'cis357-assignment5.firebasestorage.app',
  messagingSenderId: '269904265864',
  appId: '1:269904265864:web:4c07be2a8ce6f19b35153d',
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export const auth = getAuth(app);

export default db;
