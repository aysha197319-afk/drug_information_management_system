# 🔥 MediLink (Drug Information Management System) - Firebase + Backend Setup Guide

আপনার **MediLink** Flutter অ্যাপ এবং Backend দুই পাশেই **Firebase Authentication (Email/Password & Google Sign-In)**, **Password Reset**, **Cloud Firestore**, **Push Notification (FCM)** এবং **MongoDB REST API** সম্পূর্ণভাবে যুক্ত করা হয়েছে।

---

## 📂 ল্যাপটপে প্রজেক্টের ফোল্ডার পাথ (Android Studio তে ওপেন করার নিয়ম)

* **Android Studio তে `File -> Open` দিয়ে ঠিক এই ফোল্ডারটি সিলেক্ট করবেন:**
  `C:\Users\HP\AndroidStudioProjects\medilink_app`
* **Backend সার্ভারের ফোল্ডার:**
  `C:\Users\HP\AndroidStudioProjects\medilink_app\backend`

---

## 🔥 ১. Firebase Console থেকে ফাইল যোগ করার নিয়ম

### ক. Frontend (Android + Google Sign-In) এর জন্য `google-services.json`
1. `https://console.firebase.google.com` এ গিয়ে একটি নতুন প্রজেক্ট তৈরি করুন।
2. **Add App -> Android** সিলেক্ট করে Package Name দিন:
   **`com.medilink.medilink_app`**
3. **Google Sign-In কাজ করানোর জন্য SHA-1 কী যোগ করুন:**
   টার্মিনালে নিচের কমান্ড চালিয়ে `SHA1` কপি করে Firebase Console এ বসান:
   ```bash
   cd C:\Users\HP\AndroidStudioProjects\medilink_app\android
   .\gradlew signingReport
   ```
4. `google-services.json` ডাউনলোড করে এখানে রাখুন:
   `C:\Users\HP\AndroidStudioProjects\medilink_app\android\app\google-services.json`
5. Firebase Console -> **Authentication -> Sign-in method** থেকে **Email/Password** এবং **Google** Enable করুন।
6. **Firestore Database** চালু করুন।

### খ. Backend এর জন্য `serviceAccountKey.json`
1. Firebase Console -> **Project Settings -> Service Accounts -> Generate new private key** ক্লিক করুন।
2. ফাইলটি `serviceAccountKey.json` নামে এখানে সেভ করুন:
   `C:\Users\HP\AndroidStudioProjects\medilink_app\backend\serviceAccountKey.json`
3. (ঐচ্ছিক) Project Settings -> General থেকে **Web API Key** কপি করে `backend/.env` ফাইলের `FIREBASE_WEB_API_KEY=` এর পাশে বসাতে পারেন।

---

## 📱 ২. ফোনে অ্যাপ ইনস্টল ও চালানোর নিয়ম

### Backend চালু করা:
```bash
cd C:\Users\HP\AndroidStudioProjects\medilink_app\backend
npm install
npm start
```

### ফোনে অ্যাপ রান / ইনস্টল করা:
1. আপনার ফোন USB Debugging অন করে ল্যাপটপে লাগান।
2. টার্মিনালে বা Android Studio Terminal-এ চালান:
```bash
cd C:\Users\HP\AndroidStudioProjects\medilink_app
flutter pub get
adb reverse tcp:5000 tcp:5000
flutter run
```
অথবা সরাসরি ইনস্টলেবল APK ফাইল বানাতে চাইলে:
```bash
flutter build apk --release
```
*(APK তৈরি হবে: `medilink_app\build\app\outputs\flutter-apk\app-release.apk`)*
