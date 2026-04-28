let input = document.getElementById("password");
let bar = document.getElementById("strengthBar");
let text = document.getElementById("strengthText");
let suggestion = document.getElementById("suggestion");
let crackText = document.getElementById("crackTime");

input.addEventListener("input", checkStrength);

function checkStrength() {
  let val = input.value;
  let score = 0;
  let tips = [];

  // RULES
  if (val.length >= 6) {
    score += 25;
    setActive("length");
  } else {
    tips.push("Add more characters");
    setInactive("length");
  }

  if (/[A-Z]/.test(val)) {
    score += 25;
    setActive("upper");
  } else {
    tips.push("Add uppercase letter");
    setInactive("upper");
  }

  if (/[0-9]/.test(val)) {
    score += 25;
    setActive("number");
  } else {
    tips.push("Add a number");
    setInactive("number");
  }

  if (/[^A-Za-z0-9]/.test(val)) {
    score += 25;
    setActive("symbol");
  } else {
    tips.push("Add special character");
    setInactive("symbol");
  }

  // BAR UI
  bar.style.width = score + "%";

  if (score < 50) {
    bar.style.background = "red";
    text.innerText = "Weak ❌";
  } else if (score < 100) {
    bar.style.background = "orange";
    text.innerText = "Medium ⚠️";
  } else {
    bar.style.background = "green";
    text.innerText = "Strong ✅";
  }

  // SUGGESTIONS
  suggestion.innerText = tips.join(", ");

  // CRACK TIME
  let crack = calculateCrackTime(val);
  crackText.innerText = "Time to crack: " + crack;
}

// RULE UI
function setActive(id) {
  document.getElementById(id).classList.add("active");
}

function setInactive(id) {
  document.getElementById(id).classList.remove("active");
}

// SHOW / HIDE
function togglePassword() {
  input.type = input.type === "password" ? "text" : "password";
}

// COPY
function copyPassword() {
  navigator.clipboard.writeText(input.value);
  alert("Copied!");
}

// GENERATE
function generatePassword() {
  let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
  let pass = "";

  for (let i = 0; i < 10; i++) {
    pass += chars[Math.floor(Math.random() * chars.length)];
  }

  input.value = pass;
  checkStrength();
}

// 🔐 CRACK TIME LOGIC
function calculateCrackTime(password) {
  if (!password) return "—";

  let charset = 0;

  if (/[a-z]/.test(password)) charset += 26;
  if (/[A-Z]/.test(password)) charset += 26;
  if (/[0-9]/.test(password)) charset += 10;
  if (/[^A-Za-z0-9]/.test(password)) charset += 32;

  let combinations = Math.pow(charset, password.length);

  let guessesPerSecond = 1e9; // 1 billion/sec

  let seconds = combinations / guessesPerSecond;

  return formatTime(seconds);
}

// FORMAT TIME
function formatTime(seconds) {
  if (seconds < 1) return "Instant ❌";
  if (seconds < 60) return Math.floor(seconds) + " seconds";
  if (seconds < 3600) return Math.floor(seconds / 60) + " minutes";
  if (seconds < 86400) return Math.floor(seconds / 3600) + " hours";
  if (seconds < 31536000) return Math.floor(seconds / 86400) + " days";
  if (seconds < 31536000000) return Math.floor(seconds / 31536000) + " years";

  return "Millions of years 🔥";
}