import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB7wat8_VIOGho1-CGqhBmRix3QoYmQnkA",
  authDomain: "soil-farming-agent-3864a.firebaseapp.com",
  projectId: "soil-farming-agent-3864a",
  storageBucket: "soil-farming-agent-3864a.firebasestorage.app",
  messagingSenderId: "194542874985",
  appId: "1:194542874985:web:cefbbd52da67f7cc658df8"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);