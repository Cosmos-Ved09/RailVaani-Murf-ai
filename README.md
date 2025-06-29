
# 🚉 Railway Announcement System

Welcome to the **RailVaani-Railway Announcement System** — a fully web-based bilingual announcement simulator powered by the **Murf AI API**. This project allows users to generate and replay realistic train announcements in both **English and Hindi**, complete with platform numbers, delays, and AM/PM time format support.

> 🎤 Make your own announcements. Revisit previous ones. All in a single interface.

---

## 🛠 What I Built

This project addresses the need for **realistic bilingual railway announcements** that can be generated dynamically based on user input. It solves:

- Lack of accessible simulation tools for train announcements.
- Difficulty in practicing or demonstrating multilingual public announcement systems.

The app works fully in-browser — no database or server setup needed.

---

## 🎬 Demo

> [https://youtu.be/DCwax8_-vq4](#)  
>

---

## 🧠 How I Used Murf AI

The **Murf AI TTS API** was used to:

- Generate professional-grade voice outputs.
- Seamlessly switch between English and Hindi voices.
- Play back announcements for both live input and saved history.

API Call Sample:
```js
await fetch("http://localhost:3000/generate", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ text, voice: "en-US-natalie" })
});
```

---

## 🧩 Features

- ✅ Train number, name, route (source, via, destination)
- ✅ Arrival/Departure & Delay modes
- ✅ English + Hindi announcements
- ✅ AM/PM support for time format
- ✅ Save and replay past announcements
- ✅ Smooth UI with background and shadowed card
- ✅ Fully local – no server required

---

#

---

## 💻 Tech Stack

- HTML5  
- CSS3 (with backdrop blur, gradients, shadows)  
- Vanilla JavaScript  
- [Murf AI](https://murf.ai/) for TTS API  
- LocalStorage for persistence  

---

## 💡 Use Case & Impact

This tool can be useful for:

- 🧑‍🏫 Railway training modules  
- 🎓 Educational simulations  
- 🧪 Hackathons & demos involving TTS  
- 🛠 Voice-enabled accessibility systems  
- 🇮🇳 Multilingual public address R&D

---

## 📂 Code Repository

> [🔗 View on GitHub](https://github.com/Cosmos-Ved09/RailVaani-Murf-ai)  
*

---

## 🧠 Inspiration

Inspired by real-life Indian railway announcements, this project attempts to bring the **emotion and urgency** of public address systems into a digital simulation.

---

## 🙌 Acknowledgements

- **Murf AI** for voice generation API  
- **Unsplash** for the background image  
- Fonts by **Google Fonts (Orbitron)**

---

> 🔥 *This project was built as a submission for the [Murf AI Coding Challenge 2](https://lu.ma/0dzhcc01)*
