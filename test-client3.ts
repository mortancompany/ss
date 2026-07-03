import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc } from 'firebase/firestore';
import firebaseConfig from './firebase-applet-config.json' with { type: 'json' };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

async function test() {
  try {
    const cred = await signInWithEmailAndPassword(auth, 'backend@gazete.com', 'backend123');
    console.log('Logged in as:', cred.user.uid);
    const snap = await getDoc(doc(db, 'users', cred.user.uid));
    console.log('Read success:', snap.data());
  } catch(err: any) {
    if (err.code === 'auth/operation-not-allowed') {
         console.warn('Cannot test - email auth is turned off in Firebase project.');
    } else {
         console.error('Error:', err.message, err.code);
    }
  }
}
test();
