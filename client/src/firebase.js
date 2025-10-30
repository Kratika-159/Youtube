import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAlgxVRAcTQsagIa8Ze6ljUgkf81oSpJJw",
  authDomain: "video-6fb5c.firebaseapp.com",
  projectId: "video-6fb5c",
  storageBucket: "video-6fb5c.appspot.com",
  messagingSenderId: "102502802072",
  appId: "1:102502802072:web:9a1072d19ff1b65a31a6ed"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth()
export const provider = new GoogleAuthProvider();


export default app;