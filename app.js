import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";


// ================= MESSAGE FUNCTION =================
function showMessage(msg, type = "info") {
  const box = document.getElementById("msg");
  if (!box) return;

  box.innerText = msg;
  box.style.display = "block";

  // Color based on type
  if (type === "success") box.style.background = "#2e7d32";
  else if (type === "error") box.style.background = "#c62828";
  else box.style.background = "#333";

  setTimeout(() => {
    box.style.display = "none";
  }, 3000);
}


// ================= HELPER =================
function isEmpty(value) {
  return !value || value.trim() === "";
}


// ================= REGISTER =================
window.register = async function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (isEmpty(email) || isEmpty(password)) {
    showMessage("⚠ Please fill all fields", "error");
    return;
  }

  try {
    await createUserWithEmailAndPassword(auth, email, password);
    showMessage("✅ Registered Successfully", "success");
  } catch (error) {
    console.error(error);
    showMessage(error.message, "error");
  }
};


// ================= LOGIN =================
window.login = async function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (isEmpty(email) || isEmpty(password)) {
    showMessage("⚠ Please fill all fields", "error");
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    showMessage("✅ Login Successful", "success");

    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);

  } catch (error) {
    console.error(error);
    showMessage(error.message, "error");
  }
};


// ================= LOGOUT =================
window.logout = async function () {
  try {
    await signOut(auth);
    showMessage("👋 Logged out successfully", "success");

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1000);

  } catch (error) {
    console.error(error);
    showMessage("Logout failed", "error");
  }
};


// ================= ADD SOIL =================
window.addSoil = async function () {
  const soil = document.getElementById("soilType").value;
  const crops = document.getElementById("crops").value;

  if (isEmpty(soil) || isEmpty(crops)) {
    showMessage("⚠ Enter soil and crops", "error");
    return;
  }

  try {
    await addDoc(collection(db, "soil"), { soil, crops });
    showMessage("🌱 Soil Added Successfully", "success");
  } catch (error) {
    console.error(error);
    showMessage(error.message, "error");
  }
};


// ================= ADD DISTRIBUTOR =================
window.addDistributor = async function () {
  const name = document.getElementById("name").value;
  const location = document.getElementById("location").value;

  if (isEmpty(name) || isEmpty(location)) {
    showMessage("⚠ Enter all distributor details", "error");
    return;
  }

  try {
    await addDoc(collection(db, "distributors"), { name, location });
    showMessage("🚜 Distributor Added Successfully", "success");
  } catch (error) {
    console.error(error);
    showMessage(error.message, "error");
  }
};


// ================= VIEW SOIL =================
window.getSoil = async function () {
  const container = document.getElementById("soilData");

  try {
    container.innerHTML = "⏳ Loading...";

    const snapshot = await getDocs(collection(db, "soil"));

    let data = "";

    snapshot.forEach(doc => {
      const d = doc.data();

      data += `
        <div style="
          background:#e8f5e9;
          margin:10px;
          padding:10px;
          border-radius:10px;
        ">
          <strong>🌱 Soil:</strong> ${d.soil} <br>
          <strong>🌾 Crops:</strong> ${d.crops}
        </div>
      `;
    });

    container.innerHTML = data || "No data found";

  } catch (error) {
    console.error(error);
    container.innerHTML = "❌ Failed to load data";
  }
};


// ================= VIEW DISTRIBUTOR =================
window.getDistributor = async function () {
  const container = document.getElementById("distributorData");

  try {
    container.innerHTML = "⏳ Loading...";

    const snapshot = await getDocs(collection(db, "distributors"));

    let data = "";

    snapshot.forEach(doc => {
      const d = doc.data();

      data += `
        <div style="
          background:#e3f2fd;
          margin:10px;
          padding:10px;
          border-radius:10px;
        ">
          <strong>🚜 Name:</strong> ${d.name} <br>
          <strong>📍 Location:</strong> ${d.location}
        </div>
      `;
    });

    container.innerHTML = data || "No data found";

  } catch (error) {
    console.error(error);
    container.innerHTML = "❌ Failed to load data";
  }
};