import { auth } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Register
window.register = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Registration Successful");
      window.location.href = "login.html";
    })
    .catch(err => alert(err.message));
};

// Login
window.login = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => window.location.href = "dashboard.html")
    .catch(err => alert(err.message));
};

// Auth Protect
onAuthStateChanged(auth, user => {
  if (!user && location.pathname.includes("dashboard")) {
    window.location.href = "login.html";
  }
});

// Logout
window.logout = function () {
  signOut(auth).then(() => window.location.href = "login.html");
};
