# 🔐 Maskify – Cryptography based Extension

Maskifyyy is a **browser extension** that helps protect sensitive data typed into web pages by **masking and encrypting it on the fly**.  
It uses a **chaotic encryption algorithm (logistic map)** for generating secure key streams, making it harder to guess or brute-force.

---

## ✨ Features
- 🔒 **Automatic Masking**: Detects sensitive inputs (emails, numbers, passwords, OTPs, keywords).
- 🔐 **Chaotic Encryption**: Uses logistic map to generate key stream for XOR encryption.
- ⭐ **Context Menu Decrypt**: Right-click → *Decrypt Masked Text*.
- ⚡ Works on any website, all `<input>`, `<textarea>`, and `contenteditable` fields.
- 🛠️ Custom seed for decryption (so only you can decrypt).

---

## 📦 Installation

### Option 1: Download ZIP
1. [Download the latest release](https://github.com/kavana185/maskify/releases).
2. Extract the `.zip` file.

### Option 2: Clone
```bash
git clone https://github.com/your-username/maskifyyy-extension.git
```

##🚀 Load in Chrome/Edge
Open chrome://extensions (or Edge → Extensions).
Enable Developer Mode (toggle top right).
Click Load Unpacked.
Select the extracted project folder.
Now the extension is installed 🎉

##🖥️ Usage

Start typing in any input/textarea (email, phone, password, secret keys, etc.).
→ The extension will mask and encrypt the detected sensitive text.
To decrypt, right-click in the input box and select "Decrypt Masked Text".
→ You will be prompted to enter your secret seed (e.g. 0.6789).
The text will be restored.

##📂 Project Structure
maskifyyy-extension/
│── manifest.json       # Extension manifest
│── background.js       # Handles context menu and messaging
│── content.js          # Detects & encrypts inputs, decrypts on request

##🔮 Future Enhancements
-Custom UI popup for setting seed & chaos parameter
-Multiple encryption algorithms
-Save/load user preferences
