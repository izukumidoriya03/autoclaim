// ---------------- FIREBASE INIT ----------------
const firebaseConfig = {
  apiKey: "AIzaSyCKUNU_AdLUBwUjYvpj5SExAAAi_A4sNko",
  authDomain: "autoclaim-85267.firebaseapp.com",
  projectId: "autoclaim-85267",
  storageBucket: "autoclaim-85267.firebasestorage.app",
  messagingSenderId: "752372946405",
  appId: "1:752372946405:web:de59c554e1365fca9e0b0c"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

console.log("🔥 Firebase connected");

// ---------------- GLOBAL STATE ----------------
let currentUserId = null;

// ---------------- UI HELPERS ----------------
function hideAll() {
  document.querySelectorAll("section")
    .forEach(s => s.classList.add("hidden"));
}

function showProgress(nextPageFn) {
  hideAll();
  document.getElementById("progressScreen").classList.remove("hidden");

  setTimeout(() => {
    nextPageFn();
  }, 2500);
}

// ---------------- NAVIGATION ----------------
function goToLogin() {
  hideAll();
  document.getElementById("login").classList.remove("hidden");
}

function goToSignup() {
  hideAll();
  document.getElementById("signup").classList.remove("hidden");
}

function goToKYC() {
  hideAll();
  document.getElementById("kyc").classList.remove("hidden");
}

function goToHome() {
  hideAll();
  document.getElementById("home").classList.remove("hidden");
}

function goToML() {
  hideAll();
  document.getElementById("ml").classList.remove("hidden");

  setTimeout(() => {
    hideAll();
    document.getElementById("contract").classList.remove("hidden");
  }, 2500);
}

function goToSuccess() {
  hideAll();
  document.getElementById("success").classList.remove("hidden");
}

// ---------------- FIRESTORE LOGIC ----------------

// SAVE USER (SIGNUP)
function saveUser() {
  console.log("saveUser called");

  db.collection("users").add({
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    govtId: document.getElementById("govtId").value,
    publicKey: "0xA92F...9B21",
    ekycStatus: "PENDING",
    createdAt: new Date()
  }).then((docRef) => {
    currentUserId = docRef.id;
    console.log("User saved:", currentUserId);
    showProgress(goToKYC);
  }).catch(err => {
    console.error("Error saving user:", err);
  });
}

// UPDATE e-KYC STATUS
function updateKYC() {
  if (!currentUserId) {
    console.error("No user ID found");
    return;
  }

  db.collection("users").doc(currentUserId).update({
    ekycStatus: "VERIFIED"
  }).then(() => {
    console.log("KYC verified");
    showProgress(goToHome);
  });
}

// SAVE CLAIM
function saveClaim() {
  console.log("saveClaim called");

  db.collection("claims").add({
    userId: currentUserId,
    policyNumber: document.getElementById("policy").value,
    bankAccount: document.getElementById("bank").value,
    location: document.getElementById("location").value,
    mlResult: "VALID",
    claimStatus: "APPROVED",
    createdAt: new Date()
  }).then(() => {
    console.log("Claim saved");
    showProgress(goToML);
  }).catch(err => {
    console.error("Error saving claim:", err);
  });
}
