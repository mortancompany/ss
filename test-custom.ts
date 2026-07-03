import admin from 'firebase-admin';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithCustomToken } from 'firebase/auth';
import { getFirestore, collection, doc, setDoc } from 'firebase/firestore';
import firebaseConfig from './firebase-applet-config.json' with { type: 'json' };

admin.initializeApp({
  projectId: firebaseConfig.projectId,
});

async function test() {
  try {
    const customToken = await admin.auth().createCustomToken('server-admin');
    console.log('Got custom token!');
    
    // Now initialize frontend SDK
    const clientApp = initializeApp(firebaseConfig);
    const clientAuth = getAuth(clientApp);
    const clientDb = getFirestore(clientApp, firebaseConfig.firestoreDatabaseId);
    
    const cred = await signInWithCustomToken(clientAuth, customToken);
    console.log('Signed in as:', cred.user.uid);
    
    await setDoc(doc(collection(clientDb, 'test'), 'test-custom-token'), { success: true });
    console.log('Wrote successfully to Firestore!');
  } catch(err: any) {
    console.error('Error:', err.message, err.code);
  }
}
test();
