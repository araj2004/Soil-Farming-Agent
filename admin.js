import { auth } from "./firebase.js";
import { onAuthStateChanged } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

onAuthStateChanged(auth, (user) => {
  if (user) {
    const email = user.email;

    if (email !== "admin@gmail.com") {
      alert("❌ Access Denied (Admin Only)");
      window.location.href = "dashboard.html";
    }

  } else {
    alert("⚠ Please login first");
    window.location.href = "login.html";
  }
});