// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
export const firebaseConfig = {
  apiKey: "AIzaSyBBnytO_f6t595SaP-lPkiDfXQtnTvkjH8",
  authDomain: "mobile2026-abe0c.firebaseapp.com",
  projectId: "mobile2026-abe0c",
  storageBucket: "mobile2026-abe0c.firebasestorage.app",
  messagingSenderId: "552244543645",
  appId: "1:552244543645:web:04ecb152f7721d7ca2d474"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const database = getFirestore();