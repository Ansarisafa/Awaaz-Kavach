# Awaaz Kavach – A Voice-First Scam Shield for Every Indian

**Awaaz Kavach** ("Voice Shield") is a voice-first cybersecurity assistant designed to help elderly people, first-time smartphone users, people with visual impairments, and small shopkeepers check suspicious phone calls, WhatsApp messages, SMS alerts, and payment requests.

> **Emergency Safety Reminder:** Never share your OTP, UPI PIN, ATM PIN, or banking passwords with anyone.

---

## What Awaaz Kavach Does

1. **Voice-First Input with Editable Review:** Users tap **Tell us what happened**, speak naturally in **English, Hindi, Marathi, or Urdu** (via browser speech recognition), review and edit the recognized text, or type directly if voice is unavailable.
2. **Scam Risk Assessment:** Checks descriptions for warning signs including OTP/PIN requests, credential requests, urgent transfers, UPI collect requests, threats of arrest ("digital arrest"), fake bank/police/courier impersonation, screen-sharing apps (`AnyDesk`, `TeamViewer`, APKs), suspicious links, QR code scams, and secrecy pressure.
3. **Clear Classifications & Spoken Guidance:** Categorizes situations into `LIKELY SCAM`, `SUSPICIOUS – VERIFY FIRST`, or `NO CLEAR WARNING SIGNS`, explains why, lists simple next steps (including calling **1930** or visiting `https://www.cybercrime.gov.in/`), and reads results aloud with Text-to-Speech.
4. **Trusted Family Support:** Lets users enter a trusted person's name and phone number, customize an alert message, and share it via WhatsApp, their device's share menu, or copy-paste. Nothing is sent automatically.
5. **5 Built-In Demo Scenarios:** Includes five realistic sample cases (4 scam scenarios + 1 legitimate bank alert) clearly labeled as examples for learning.

---

## How to Run the Application

### Prerequisites
- **Node.js 18+**
- **Google Chrome** or **Microsoft Edge** recommended for Web Speech API microphone support (all browsers support the typed-input fallback).

### Setup & Start
```bash
npm install
npm run dev
```

For production builds:
```bash
npm run build
NODE_ENV=production npm start
```

Open `http://localhost:3000`.

---

## How to Configure the AI API Key Securely

Awaaz Kavach works immediately **without any API key** by running in **Rule-Based Demonstration Mode**.

To enable live Gemini AI risk assessment:
1. Set `GEMINI_API_KEY` in your environment secrets (or local `.env` based on `.env.example`).
2. Restart the server.

**Security Practices:**
- `GEMINI_API_KEY` is read strictly on the backend (`server/analyzer.ts`) and is never exposed to the browser bundle.
- User voice recordings and descriptions are never stored or logged by the server.

---

## How to Test the Application

1. **Demo Scenarios:** Click each of the 5 scenarios under **Try a Demo**:
   - Fake bank officer asking for OTP -> `LIKELY SCAM`
   - Fake police threatening arrest over video call -> `LIKELY SCAM`
   - Courier scam asking for small payment through a link -> `LIKELY SCAM`
   - Unknown person asking to install a screen-sharing app -> `LIKELY SCAM`
   - Normal bank notification -> `NO CLEAR WARNING SIGNS`
2. **Typed Input & Privacy Guard:** Submit blank text to confirm validation, or enter a 16-digit card pattern to confirm the non-storage privacy warning appears.
3. **Voice Input & Fallback:** Test speaking with **Tell us what happened** in Chrome/Edge, then edit the transcript before clicking **Check If It's a Scam**. Test in a browser without SpeechRecognition or with mic permission denied to confirm the typed-input fallback message.
4. **Spoken Results (TTS):** Click **Listen to Result** and **Stop Voice**.
5. **Multilingual Switching:** Switch between **English**, **हिन्दी**, **मराठी**, and **اردو** (verifying right-to-left layout for Urdu).
6. **Trusted Family Share:** Enter a contact name/number and test **Share via WhatsApp**, **Share via Phone Menu**, and **Copy Message**.

---

## Current Limitations

- **Does not monitor live phone calls:** Browsers cannot listen to active phone or WhatsApp calls automatically; users must describe or paste what happened.
- **Browser-dependent speech features:** Speech-to-Text (`SpeechRecognition`) and Text-to-Speech (`speechSynthesis`) voice availability vary by browser and operating system.
- **No identity verification or guarantee:** Awaaz Kavach provides an automated risk assessment only and cannot verify caller identities or guarantee whether a message is genuine or fraudulent.
- **Report real fraud promptly:** If money has been lost to suspected cyber fraud in India, call **1930** immediately and report at `https://www.cybercrime.gov.in/`.
