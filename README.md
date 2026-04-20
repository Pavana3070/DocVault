# 🔐 DocVault — Personal Document Vault

A secure personal web application to store and manage important vehicle documents like RC Book, Insurance, Driving Licence, and PUC Certificate.

![DocVault](https://img.shields.io/badge/Status-Live-brightgreen) ![Firebase](https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-orange) ![Cloudinary](https://img.shields.io/badge/Storage-Cloudinary-blue) ![Netlify](https://img.shields.io/badge/Deployed-Netlify-teal)

---

## 🌐 Live Demo
👉 **https://classy-tapioca-713d09.netlify.app**

---

## ✨ Features

- 🔐 **Secure Login** — Email & password authentication via Firebase
- 📁 **Document Categories** — RC Book, Insurance, Driving Licence, PUC, Other
- ⬆️ **Easy Upload** — Drag & drop or browse (PDF, JPG, PNG up to 20MB)
- 🔍 **Search & Filter** — Find documents instantly by name or category
- 👁️ **In-app Preview** — View PDFs and images without downloading
- ⬇️ **Download** — Save any document to your device
- 🗑️ **Delete** — Remove documents you no longer need
- 🌙 **Dark/Light Mode** — Auto-detects your system preference
- 📱 **Mobile Friendly** — Fully responsive, works on any device

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML, CSS, JavaScript | Frontend |
| Firebase Authentication | User login & security |
| Firebase Firestore | Document metadata storage |
| Cloudinary | File storage (PDF, images) |
| Netlify | Hosting & deployment |

---

## 📸 Screenshots

### Login Page
> Clean, secure login with navy & gold design

### Dashboard
> All documents in one place with search and category filters

---

## 🚀 Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/Pavana3070/DocVault.git
cd DocVault
```

### 2. Configure Firebase
- Create a project at https://console.firebase.google.com
- Enable Email/Password Authentication
- Create a Firestore database
- Copy your config into `app.js`

### 3. Configure Cloudinary
- Create a free account at https://cloudinary.com
- Create an unsigned upload preset
- Update the cloud name and preset in `app.js`

### 4. Run locally
```bash
# Using VS Code Live Server
# Right-click index.html → Open with Live Server
```

### 5. Deploy
```bash
# Drag and drop folder to https://netlify.com
```

---

## 🔒 Security

- Only authenticated users can access documents
- Each user can only access their own files
- Firebase Security Rules prevent unauthorized access
- Cloudinary unsigned preset is scoped to uploads only

---

## 👨‍💻 Author

**Pavana** — Built from scratch with zero prior Firebase experience!

- GitHub: [@Pavana3070](https://github.com/Pavana3070)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
