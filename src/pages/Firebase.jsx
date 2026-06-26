// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCK5DvgHa5AxKM5m5UWOkIVR-D_gD9mAks",
  authDomain: "auth-05-02-2007.firebaseapp.com",
  projectId: "auth-05-02-2007",
  storageBucket: "auth-05-02-2007.firebasestorage.app",
  messagingSenderId: "960843659022",
  appId: "1:960843659022:web:e1b22bb1110629beb2c95f",
  measurementId: "G-ZJXBHT3DJJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;