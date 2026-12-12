# MCM101 Midterm Master (VU Lessons 1–18)

Mobile-first midterm exam preparation app for Virtual University of Pakistan (**MCM101: Introduction to Mass Communication**, Lessons 1–18, 38-mark / 60-minute pattern).

## How to Get the Android APK from GitHub

1. Push this repository to GitHub (on `main` or `master`).
2. GitHub Actions automatically runs **Build Android APK** (`.github/workflows/build-apk.yml`).
3. Download `MCM101-Midterm-Master.apk` using either method:
   - **Direct 1-Tap APK (Easiest on Phone):** Open your GitHub repository **Releases** page -> **MCM101 Midterm Master APK (Latest Build)** -> tap `MCM101-Midterm-Master.apk`.
   - **Actions Artifact:** Open the **Actions** tab -> click the latest green **Build Android APK** run -> download **MCM101-Midterm-Master-APK**.

## Local Build Commands

```bash
npm install --legacy-peer-deps
npm run build:android
cd android && ./gradlew assembleDebug
```
