# DocVault — Setup Guide

A secure personal website to store and manage your vehicle documents (RC, Insurance, Driving Licence, PUC, etc.).

---

## Project Structure

```
docvault/
├── index.html       ← Login / Sign-up page
├── dashboard.html   ← Main document management page
├── style.css        ← All styles (dark/light mode, responsive)
├── app.js           ← Firebase config & initialisation
└── SETUP.md         ← This file
```

---

## Step 1 — Create a Firebase Project

1. Go to **https://console.firebase.google.com**
2. Click **"Add project"**
3. Enter a project name (e.g. `docvault-personal`)
4. Disable Google Analytics (not needed) → Click **"Create project"**
5. Wait for creation, then click **"Continue"**

---

## Step 2 — Register a Web App & Get Config

1. On the Project Overview page, click the **`</>`** (Web) icon
2. Enter an app nickname (e.g. `docvault-web`)
3. Do **not** enable Firebase Hosting (we'll host it locally or elsewhere)
4. Click **"Register app"**
5. Firebase will show you a `firebaseConfig` object like this:

```js
const firebaseConfig = {
  apiKey:            "AIzaSyXXXXXXXXXXXXXXXXXXXXXX",
  authDomain:        "docvault-personal.firebaseapp.com",
  projectId:         "docvault-personal",
  storageBucket:     "docvault-personal.appspot.com",
  messagingSenderId: "123456789012",
  appId:             "1:123456789012:web:abcdef1234567890"
};
```

6. **Copy this entire object** and paste it into `app.js`, replacing the placeholder values.

---

## Step 3 — Enable Email/Password Authentication

1. In the Firebase Console sidebar, click **"Build" → "Authentication"**
2. Click **"Get started"**
3. Under **"Sign-in method"**, click **"Email/Password"**
4. Toggle **"Enable"** to ON
5. Click **"Save"**

> **Creating your account:** Open `index.html` in a browser, click "Create Account", and sign up with your email. After that, you can disable new sign-ups in the Firebase Console → Authentication → Settings → "Disable sign-up" if you want to lock it to just your account.

---

## Step 4 — Set Up Firestore Database

1. In the Firebase Console sidebar, click **"Build" → "Firestore Database"**
2. Click **"Create database"**
3. Choose **"Start in production mode"** (we'll add rules next)
4. Select a region close to you (e.g. `asia-south1` for India)
5. Click **"Enable"**

### Firestore Security Rules

In Firestore → **Rules** tab, replace everything with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Only the authenticated owner can read/write their own documents
    match /users/{userId}/documents/{docId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

Click **"Publish"**.

---

## Step 5 — Set Up Firebase Storage

1. In the Firebase Console sidebar, click **"Build" → "Storage"**
2. Click **"Get started"**
3. Choose **"Start in production mode"**
4. Select the same region as Firestore
5. Click **"Done"**

### Storage Security Rules

In Storage → **Rules** tab, replace everything with:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Only the authenticated owner can read/write their own files
    match /users/{userId}/documents/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

Click **"Publish"**.

---

## Step 6 — Paste Your Firebase Config

Open `app.js` and replace the placeholder config with the one you copied in Step 2:

```js
const firebaseConfig = {
  apiKey:            "AIzaSyXXXXXXXXXXXXXXXXXXXXXX",
  authDomain:        "docvault-personal.firebaseapp.com",
  projectId:         "docvault-personal",
  storageBucket:     "docvault-personal.appspot.com",
  messagingSenderId: "123456789012",
  appId:             "1:123456789012:web:abcdef1234567890"
};
```

---

## Step 7 — Run the App

You need a local web server because Firebase requires `http://` or `https://` (not `file://`).

### Option A — VS Code Live Server (easiest)
1. Install the **"Live Server"** extension in VS Code
2. Right-click `index.html` → **"Open with Live Server"**

### Option B — Python
```bash
cd docvault
python3 -m http.server 8080
# Open http://localhost:8080
```

### Option C — Node.js
```bash
cd docvault
npx serve .
# Open the URL shown in terminal
```

---

## Step 8 — Deploy (Optional)

To make it accessible from anywhere:

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialise hosting in the project folder
firebase init hosting
# - Select your project
# - Public directory: . (current folder)
# - Single-page app: No
# - Overwrite index.html: No

# Deploy
firebase deploy --only hosting
```

Firebase will give you a URL like `https://docvault-personal.web.app`.

---

## Features Summary

| Feature | Details |
|---|---|
| Authentication | Email + Password via Firebase Auth |
| Document Storage | Firebase Cloud Storage (PDF, JPG, PNG, max 20 MB) |
| Metadata | Stored in Firestore (name, category, date, size, URL) |
| Categories | RC Book, Insurance, Driving Licence, PUC, Other |
| Search | Real-time search by document name |
| Filter | Filter by document category via sidebar |
| Preview | In-app preview for PDFs and images |
| Download | Direct download via signed URL |
| Delete | Removes from both Firestore and Storage |
| Dark Mode | Auto-detects system preference |
| Mobile | Fully responsive with collapsible sidebar |

---

## Troubleshooting

**"Permission denied" errors** → Check your Firestore and Storage security rules are published correctly.

**Files not uploading** → Make sure `storageBucket` in your config ends in `.appspot.com` (not `.firebasestorage.app` — some newer projects use the new format; use whichever Firebase provided).

**Blank page / JS errors** → Open browser DevTools (F12), check the Console tab. Usually a config copy-paste mistake.

**CORS errors** → You must open the files via a local server (see Step 7), not by double-clicking the HTML file.
