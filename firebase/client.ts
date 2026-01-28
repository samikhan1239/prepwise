// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import {getAuth} from 'firebase/auth';
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBms4gjV6KZhszvERS8AYwdtReubayFfHY",
  authDomain: "prepwise-8578a.firebaseapp.com",
  projectId: "prepwise-8578a",
  storageBucket: "prepwise-8578a.firebasestorage.app",
  messagingSenderId: "183062299682",
  appId: "1:183062299682:web:7cef4cdcef497f2d5cf67b",
  measurementId: "G-WNPQF83NLK"
};

// Initialize Firebase
const app =  !getApps.length ? initializeApp(firebaseConfig) : getApp();
 export const auth = getAuth(app);
 export const db = getFirestore(app);