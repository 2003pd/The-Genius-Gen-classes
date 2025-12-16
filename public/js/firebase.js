// Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

 const firebaseConfig = {
    apiKey: "AIzaSyDxsJSLn6s-DhLd2JF0p5Db2Pr_OXE8D4o",
    authDomain: "tuition-web-6d97c.firebaseapp.com",
    projectId: "tuition-web-6d97c",
    storageBucket: "tuition-web-6d97c.firebasestorage.app",
    messagingSenderId: "951646483242",
    appId: "1:951646483242:web:0a5b7d78948a3208b96453",
    measurementId: "G-KRDLQP5KM0"
  };

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
