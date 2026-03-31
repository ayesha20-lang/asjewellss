// Live Firebase configuration for ASjewells
const firebaseConfig = {
    apiKey: "AIzaSyBCy1X3AveLl6XrB40lRQNsuQ1tb2on7_A",
    authDomain: "asjewells.firebaseapp.com",
    projectId: "asjewells",
    storageBucket: "asjewells.firebasestorage.app",
    messagingSenderId: "984980910509",
    appId: "1:984980910509:web:65939529de8a083645b124",
    measurementId: "G-MC8CEQHNC8"
};

// Initialize Firebase (SDK version 8 syntax)
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
