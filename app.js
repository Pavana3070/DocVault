// ════════════════════════════════════════════════════════════════
//  app.js — DocVault Configuration
// ════════════════════════════════════════════════════════════════

// ── FIREBASE CONFIG ─────────────────────────────────────────────
const firebaseConfig = {
  apiKey:            "AIzaSyDHBPkCQjQYb3OUg173jrbBmyT8ACC2o1A",
  authDomain:        "docdome-51e1b.firebaseapp.com",
  projectId:         "docdome-51e1b",
  messagingSenderId: "197179143478",
  appId:             "1:197179143478:web:3c33770be2ff21e2e96f97"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

// ── CLOUDINARY UPLOAD FUNCTION ───────────────────────────────────
async function uploadToCloudinary(file, onProgress) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "docdome_preset");

  let prog = 0;
  const progTimer = setInterval(() => {
    prog = Math.min(prog + 10, 90);
    if (onProgress) onProgress(prog);
  }, 300);

  try {
    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dqomb0clh/auto/upload",
      { method: "POST", body: formData }
    );

    clearInterval(progTimer);
    if (onProgress) onProgress(100);

    const data = await res.json();
    console.log("Cloudinary response:", data);

    if (!res.ok) {
      throw new Error(data.error ? data.error.message : "Upload failed " + res.status);
    }

    return { url: data.secure_url, publicId: data.public_id };

  } catch (err) {
    clearInterval(progTimer);
    throw err;
  }
}
