# File Share Hotspot (Monorepo)

A professional, high-performance file sharing application that allows you to transfer files between your Windows PC and Android devices over a local Wi-Fi hotspot.

Built with **Electron**, **Capacitor**, and **Express**, featuring resumable uploads via the **TUS protocol**.

## 🚀 Key Features
- **High Speed**: Integrated Gzip compression middleware for significantly faster data transfer.
- **Resumable Uploads**: Supports the TUS protocol, allowing interrupted uploads to resume from where they left off.
- **Multi-Platform**: Native applications for Windows (.exe) and Android (.apk).
- **Security**: Protected by a PIN system for every file sharing session.

---

## 🛠️ Development Setup
Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (latest version)
- [Android Studio](https://developer.android.com/studio) (for building the APK)

### Installation
1. Clone this repository.
2. Run the following command in the root directory:
   ```bash
   npm install
   ```

---

## 📦 Building the Application

### 1. Build for Windows (.exe)
To create the Windows installer, run:
```bash
npm run build:win
```
The installer will be generated in the `dist/` folder.

### 2. Build for Android (.apk)
1. Sync the web assets to the Android project:
   ```bash
   npm run cap:sync
   ```
2. Open the project in Android Studio:
   ```bash
   npm run android:open
   ```
3. Inside Android Studio, go to **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
4. The `.apk` file will be generated in `apps/mobile-android/app/build/outputs/apk/`.

---

## 📖 Usage Guide

### Step 1: Run on PC (Host)
1. Open the **File Share Hotspot** app on Windows.
2. Enable the Wi-Fi Hotspot on your Windows machine.
3. The app will display a **URL** (e.g., `http://192.168.1.5:4545`) and a **PIN**.

### Step 2: Connect on Android (Client)
1. Connect your Android device to the same Wi-Fi hotspot as the PC.
2. Open the app on Android.
3. Enter the **URL** shown on the PC into the **"Android: Connect to PC"** field and click **Connect**.
4. Enter the corresponding **PIN** to start uploading or downloading files.

---

## 📂 Project Structure
- `apps/desktop-electron`: Core Electron logic and the Host Server (Express).
- `apps/mobile-android`: Native Android project (Capacitor).
- `packages/ui-assets`: Shared web interface (Renderer) used across platforms.
- `packages/shared-logic`: Shared constants and communication protocols.

---

## 🧪 Testing
For more detailed manual testing instructions, please refer to [docs/TESTING.md](docs/TESTING.md).
