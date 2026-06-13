import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBAbxV_YPydKYUe0zGOBggiVdnePhlzKxg",
  authDomain: "shchat-f0ea9.firebaseapp.com",
  projectId: "shchat-f0ea9",
  storageBucket: "shchat-f0ea9.firebasestorage.app",
  messagingSenderId: "901388212370",
  appId: "1:901388212370:web:b47599aea059d56216ae4b",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);