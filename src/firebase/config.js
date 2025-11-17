import { initializeApp } from 'firebase/app';
import { getFirestore, collection } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "chocolatesparati.firebaseapp.com",
  projectId: "chocolatesparati",
  storageBucket: "chocolatesparati.appspot.com",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const productoMesRef = collection(db, 'productoDelMes');