
const firebaseConfig = {
    apiKey: "AIzaSyCOwyT4MGOnS-J1wwHrLWHYKphKLWfyeKM",
    authDomain: "formnest-b8237.firebaseapp.com",
    projectId: "formnest-b8237",
    storageBucket: "formnest-b8237.firebasestorage.app",
    messagingSenderId: "170217276565",
    appId: "1:170217276565:web:d0100f3e98369bad29879c",
    measurementId: "G-E67TBKY8TY"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Authentication
const auth = firebase.auth();

// Firestore
const db = firebase.firestore();

console.log("FormNest Firebase Connected Successfully!");
