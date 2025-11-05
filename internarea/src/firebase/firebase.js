// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDkrMU3WAQdLWNrzOLUUqroA_nEVDL677c",
  authDomain: "internarea-3a2c1.firebaseapp.com",
  projectId: "internarea-3a2c1",
  storageBucket: "internarea-3a2c1.firebasestorage.app",
  messagingSenderId: "193755688705",
  appId: "1:193755688705:web:2b9a1a2bc82d84f41cf500"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export { auth, provider };