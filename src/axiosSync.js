import axios from 'axios';
import { db } from './firebase';
import { collection, addDoc, doc, setDoc, deleteDoc } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const originalPost = axios.post;
const originalGet = axios.get;
const originalPut = axios.put;
const originalDelete = axios.delete;

// In interceptor.ts, we wrap axios functions
export const setupFirebaseAxiosSync = () => {
  axios.post = async function(url, data, config) {
    const auth = getAuth();
    const user = auth.currentUser;
    
    if (user) {
        try {
            const token = await user.getIdToken();
            config = config || {};
            config.headers = config.headers || {};
            config.headers['Authorization'] = `Bearer ${token}`;
        } catch (e) {
            console.error(e);
        }
    }
    
    // Call the original endpoint to let server.ts do LLM processing
    // (We still let server.ts save to its local memory, but we mirror to Firebase)
    const res = await originalPost.apply(axios, [url, data, config]);
    
    if (user && typeof url === 'string') {
      try {
        if (url.includes('/api/assistant/conversations')) {
          // A new conversation was created
          const newConv = res.data;
          let reqData = data;
          if (typeof data === 'string') {
             try { reqData = JSON.parse(data); } catch (e) {}
          }
          await setDoc(doc(db, 'conversations', newConv.conversation_id), {
            userId: user.uid,
            assistantId: newConv.assistant_id || reqData?.assistant_id || 'default',
            title: newConv.title || reqData?.title || 'Yeni Sohbet',
            createdAt: newConv.created_at || new Date().toISOString()
          });
        }
        else if (url.includes('/api/assistant/chat')) {
          // A chat message was sent
          const chatRes = res.data;
          let reqData = data;
          if (typeof data === 'string') {
             try { reqData = JSON.parse(data); } catch (e) {}
          }
          const convId = reqData?.conversation_id;
          if (convId && chatRes.user_message) {
            await setDoc(doc(db, 'conversations', convId, 'messages', chatRes.user_message.message_id), {
              ...chatRes.user_message,
              userId: user.uid
            });
          }
          if (convId && chatRes.assistant_message) {
            await setDoc(doc(db, 'conversations', convId, 'messages', chatRes.assistant_message.message_id), {
              ...chatRes.assistant_message,
              userId: user.uid
            });
          }
        }
        else if (url.includes('/api/workspace/items')) {
            const newItem = res.data;
            if (newItem.item_id) {
                await setDoc(doc(db, 'items', newItem.item_id), {
                    ...newItem,
                    userId: user.uid
                });
            }
        }
        else if (url.includes('/api/workspace/folders')) {
            const newFolder = res.data;
            if (newFolder.folder_id) {
                await setDoc(doc(db, 'folders', newFolder.folder_id), {
                    ...newFolder,
                    userId: user.uid
                });
            }
        }
      } catch (err) {
        console.error("Firebase Sync Intercept Error:", err);
      }
    }
    return res;
  };

  axios.put = async function(url, data, config) {
    const auth = getAuth();
    const user = auth.currentUser;
    if (user) {
        try {
            const token = await user.getIdToken();
            config = config || {};
            config.headers = config.headers || {};
            config.headers['Authorization'] = `Bearer ${token}`;
        } catch (e) { console.error(e); }
    }
    const res = await originalPut.apply(axios, [url, data, config]);
    if (user && typeof url === 'string') {
        try {
            if (url.includes('/api/workspace/items/')) {
                const itemId = url.split('/').pop();
                const updatedItem = res.data;
                await setDoc(doc(db, 'items', itemId), {
                    ...updatedItem,
                    userId: user.uid
                }, { merge: true });
            }
        } catch {}
    }
    return res;
  };

  axios.get = async function(url, config) {
    const auth = getAuth();
    const user = auth.currentUser;
    if (user) {
        try {
            const token = await user.getIdToken();
            config = config || {};
            config.headers = config.headers || {};
            config.headers['Authorization'] = `Bearer ${token}`;
        } catch (e) { console.error(e); }
    }
    return originalGet.apply(axios, [url, config]);
  };

  axios.delete = async function(url, config) {
    const auth = getAuth();
    const user = auth.currentUser;
    if (user) {
        try {
            const token = await user.getIdToken();
            config = config || {};
            config.headers = config.headers || {};
            config.headers['Authorization'] = `Bearer ${token}`;
        } catch (e) { console.error(e); }
    }
    const res = await originalDelete.apply(axios, [url, config]);
    if (user && typeof url === 'string') {
      try {
        if (url.includes('/api/workspace/items/')) {
            const itemId = url.split('/').pop();
            await deleteDoc(doc(db, 'items', itemId));
        } else if (url.includes('/api/workspace/folders/')) {
            const folderId = url.split('/').pop();
            await deleteDoc(doc(db, 'folders', folderId));
        } else if (url.includes('/api/assistant/conversations/')) {
            const convId = url.split('/').pop();
            await deleteDoc(doc(db, 'conversations', convId));
        }
      } catch {}
    }
    return res;
  };
};
