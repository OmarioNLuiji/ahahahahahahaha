// Fake percent loader
let percent = 0;
let percentText = document.getElementById("percent");

let load = setInterval(() => {
  if (percent >= 100) {
    clearInterval(load);
  } else {
    percent++;
    percentText.innerText = percent + "% complete";
  }
}, 80);

// Fake IP generator
function rand() {
  return Math.floor(Math.random() * 255);
}

function generateFakeIP() {
  return `${rand()}.${rand()}.${rand()}.${rand()}`;
}

document.getElementById("ipText").innerText =
  "IP Address Logged: " + generateFakeIP();

// Fake camera escalation
setTimeout(() => {
  document.getElementById("cameraText").innerText =
    "Camera access granted. Recording...";
}, 4000);

// Terminal roast messages
const messages = [
  "Scanning for intelligence...",
  "No results found.",
  "Attempting software update...",
  "Update failed: User error.",
  "Installing CommonSense v2.0...",
  "Installation failed permanently.",
  "Searching for WiFi signal...",
  "Connection stronger than your decision making.",
  "Locating brain activity...",
  "Idle mode detected."
];

let term = document.getElementById("terminal");
let i = 0;

function typeLine() {
  if (i < messages.length) {
    term.innerHTML += messages[i] + "\n";
    i++;
    setTimeout(typeLine, 900);
  }
}

setTimeout(typeLine, 1500);
