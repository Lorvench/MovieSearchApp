// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";

// const firebaseConfig = {
//   apiKey: "AIzaSyABNTHWWt5FkeFACEZedIKgR5N9WciaBxE",
//   authDomain: "movie-search-app-lorvench.firebaseapp.com",
//   projectId: "movie-search-app-lorvench",
//   storageBucket: "movie-search-app-lorvench.firebasestorage.app",
//   messagingSenderId: "926025660640",
//   appId: "1:926025660640:web:9879e6ad4a043006dd7885",
//   measurementId: "G-QXTXTHQMEE",
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app);
// export const db = getFirestore(app);

// import firebase from "firebase/compat/app";
// import "firebase/compat/auth";
// import "firebase/compat/firestore";

// const firebaseConfig = {
//   apiKey: "AIzaSyABNTHWWt5FkeFACEZedIKgR5N9WciaBxE",
//   authDomain: "movie-search-app-lorvench.firebaseapp.com",
//   projectId: "movie-search-app-lorvench",
//   storageBucket: "movie-search-app-lorvench.firebasestorage.app",
//   messagingSenderId: "926025660640",
//   appId: "1:926025660640:web:9879e6ad4a043006dd7885",
//   measurementId: "G-QXTXTHQMEE",
// };
// if (!firebase.apps.length) {
//   firebase.initializeApp(firebaseConfig);
// }

// export const auth = firebase.auth();
// export const db = firebase.firestore();

import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyABNTHWWt5FkeFACEZedIKgR5N9WciaBxE",
  authDomain: "movie-search-app-lorvench.firebaseapp.com",
  projectId: "movie-search-app-lorvench",
  storageBucket: "movie-search-app-lorvench.firebasestorage.app",
  messagingSenderId: "926025660640",
  appId: "1:926025660640:web:9879e6ad4a043006dd7885",
  measurementId: "G-QXTXTHQMEE",
};

// Initialize Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export const auth = firebase.auth();
export const db = firebase.firestore();
