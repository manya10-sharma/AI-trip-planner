import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAvNHmxJLa7Llbj_CWtvDuv2wjMKRia2rI",
  authDomain: "ai-trip-planner-f7540.firebaseapp.com",
  projectId: "ai-trip-planner-f7540",
  storageBucket: "ai-trip-planner-f7540.firebasestorage.app",
  messagingSenderId: "757025357756",
  appId: "1:757025357756:web:6ee17a938f8f2d58ebb5b9"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
