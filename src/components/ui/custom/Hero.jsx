import React, { useState } from "react";
import { Button } from "../button";
import { useNavigate } from "react-router-dom";
import { loginWithGoogle, logoutUser } from "@/services/auth";

function Hero({ user }) {
  const navigate = useNavigate();
  const [showMessage, setShowMessage] = useState(false);
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between px-10 py-6">
        <div className="flex items-center gap-2">
          <img
            src="/logo.svg"
            alt="AI Trip Planner"
            className="h-10 w-10"
          />
          <span className="font-bold text-xl text-blue-700">
            AI Trip Planner
          </span>
        </div>

          {user ? (
  <div className="flex items-center gap-3">
    <img
      src={user.photoURL}
      alt="User"
      className="w-9 h-9 rounded-full border"
    />
    <span className="text-sm font-medium text-gray-700">
      {user.displayName}
    </span>
    <button
      onClick={logoutUser}
      className="px-3 py-1 text-sm bg-zinc-800 text-white rounded-lg hover:bg-red-700 transition"
    >
      Logout
    </button>
  </div>
) : (
  <button
    onClick={loginWithGoogle}
    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-gray-800 transition"
  >
    Login with Google
  </button>
)}


      </div>

      {/* Hero Content */}
      <div className="flex flex-col items-center text-center px-6 mt-12">
        <h1 className="max-w-4xl font-extrabold text-5xl leading-tight">
          <span className="text-blue-700">
            Discover Your Next Adventure With AI
          </span>
          <br />
          Personalized Itineraries, Instantly
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-gray-600">
          Plan smarter trips with AI-generated itineraries based on your
          budget, travel style, and preferences.
        </p>

        <div className="mt-10 flex flex-col items-center gap-3">
  <Button
    className="px-8 py-6 text-lg rounded-xl shadow-lg hover:scale-105 transition"
    onClick={() => {
      if (!user) {
        setShowMessage(true);
        return;
      }
      navigate("/create-trip");
    }}
  >
    Start Planning Your Journey ✨
  </Button>

  {showMessage && !user && (
    <p className="text-red-500 text-sm font-medium">
      Please sign in first to plan your journey
    </p>
  )}
</div>


        {/* Feature Highlights */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl">
          <div className="p-6 bg-white rounded-xl shadow">
            🌍 <h3 className="font-semibold mt-2">Smart Destinations</h3>
            <p className="text-sm text-gray-600 mt-1">
              AI-powered destination suggestions
            </p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow">
            🧠 <h3 className="font-semibold mt-2">AI Itineraries</h3>
            <p className="text-sm text-gray-600 mt-1">
              Day-wise personalized plans
            </p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow">
            💾 <h3 className="font-semibold mt-2">Save & Export</h3>
            <p className="text-sm text-gray-600 mt-1">
              Save trips & download PDFs
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
