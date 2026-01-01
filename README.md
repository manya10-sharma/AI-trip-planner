# 🌍 AI Trip Planner

AI Trip Planner is a web-based application that helps users generate **personalized, day-wise travel itineraries** using Artificial Intelligence.  
The application focuses on **user experience, secure authentication, and AI integration** to simplify travel planning.

---

## 🚀 Features

- 🔐 **Google Authentication** using Firebase
- 🤖 **AI-generated travel itineraries** based on user preferences
- 📍 **Destination autocomplete** for faster and accurate input
- 🧭 **Personalized trip planning** (budget, duration, travel type)
- 🔄 **Regenerate trip** without re-entering inputs
- 📄 **Download itinerary as PDF**
- 💾 **Save trip locally**
- 🚫 **Restricted access** – users must sign in before planning a trip
- 🎨 **Responsive and modern UI** built with Tailwind CSS

---

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- React Router
- JavaScript (ES6+)

### Authentication
- Firebase Google Authentication

### AI Integration
- Large Language Models (LLMs) via **OpenRouter API**

---

## 🧠 How It Works

1. User logs in using Google Authentication.
2. User enters trip preferences such as destination, number of days, budget, and travel type.
3. The input data is converted into a structured prompt.
4. The prompt is sent to an AI model via OpenRouter API.
5. AI generates a personalized, day-wise itinerary.
6. The itinerary is displayed in a clean UI with options to regenerate, save, or download as PDF.

---

## 🔒 Access Control

- Users must be logged in to access the **Create Trip** page.
- If a user clicks **Start Planning Your Journey** without logging in, a message prompts them to sign in first.

---

## 📂 Project Structure (Simplified)

src/
├── components/
│ └── ui/
│ └── custom/
│ └── Hero.jsx
├── create-trip/
│ └── index.jsx
├── services/
│ └── auth.js
├── firebase.js
├── App.jsx
├── main.jsx

---

## 🧪 Future Enhancements

- 📊 My Trips dashboard
- ☁️ Permanent trip storage using Firebase Firestore
- 🗺️ Map integration for routes and places
- 📱 Improved mobile UI
- 🔗 Shareable trip links

---

## 🧑‍💻 Learning Outcomes

- React component-based architecture
- Firebase authentication and auth state management
- Conditional rendering and protected user flows
- AI API integration and prompt design
- UI/UX optimization for real-world applications

---

## 📌 Disclaimer

This project focuses on **frontend development and AI integration**.  
Backend services are used only for secure API handling where required.

---

## 📜 License

This project is for educational and learning purposes.
