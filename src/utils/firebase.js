// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDT7M0_Fr6EnYRkErtIT8R9Ap-OWR_kk8U",
  authDomain: "netflixgpt-6a4f8.firebaseapp.com",
  projectId: "netflixgpt-6a4f8",
  storageBucket: "netflixgpt-6a4f8.firebasestorage.app",
  messagingSenderId: "307386499692",
  appId: "1:307386499692:web:685ed1e7e0bb1abcaf4e49",
  measurementId: "G-T5WTW88QHL",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();
