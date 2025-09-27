import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAANpuubKEFrVoTQE0yZSg5uHQIFzJPuwM",
  authDomain: "carconnect-c86e1.firebaseapp.com",
  projectId: "carconnect-c86e1",
  storageBucket: "carconnect-c86e1.appspot.com", 
  messagingSenderId: "88473999009",
  appId: "1:88473999009:web:a16f5d40c1cdc95ab6c2e0"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
