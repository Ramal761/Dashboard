import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from  "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBK0s5KwngwWR7KmLXin3FTYsgxbq6d68w",
  authDomain: "dashboard-login-d6b95.firebaseapp.com",
  projectId: "dashboard-login-d6b95",
  storageBucket: "dashboard-login-d6b95.firebasestorage.app",
  messagingSenderId: "230797087583",
  appId: "1:230797087583:web:297719d495a88afa885cea"
};

const app = initializeApp(firebaseConfig);
 
export const auth = getAuth();
export const db = getFirestore(app);
export const provider = new GoogleAuthProvider(); 

export default app;