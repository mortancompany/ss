import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import firebaseConfig from './firebase-applet-config.json' with { type: 'json' };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

async function test() {
  try {
    const email = `test-${Date.now()}@test.com`;
    console.log('Registering', email);
    const cred = await createUserWithEmailAndPassword(auth, email, 'password123');
    console.log('Registered UID:', cred.user.uid);
    
    const userData = {
      email,
      name: 'Test User',
      credits: 50,
      status: 'active',
      createdAt: new Date().toISOString()
    };
    await setDoc(doc(db, 'users', cred.user.uid), userData);
    console.log('Successfully wrote user document!');
  } catch(err: any) {
    console.error('Error:', err.message, err.code);
  }
}
test();
