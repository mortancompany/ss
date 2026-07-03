import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import './firebase'; // Initialize Firebase
import { setupFirebaseAxiosSync } from './axiosSync';
import axios from 'axios';

axios.defaults.withCredentials = true;
setupFirebaseAxiosSync();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

