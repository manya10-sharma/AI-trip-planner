const parseTripPlan = (text) => {
  const days = text.split(/Day \d+:/).filter(Boolean);
  const titles = text.match(/Day \d+:/g) || [];

  return days.map((content, index) => ({
    title: titles[index]?.replace(":", ""),
    content: content.trim(),
  }));
};

import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import React, { useState, useEffect, useRef } from "react";
import { SelectBudgetOptions } from "../constants/options";
import { Button } from "@/components/ui/button";



function CreateTrip() {
  const [selectedTravel, setSelectedTravel] = useState(null);
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [selectedBudget, setSelectedBudget] = useState(null);
  const [selectedTravelType, setSelectedTravelType] = useState(null);
  const [error, setError] = useState("");
  const [tripPlan, setTripPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const tripPlanRef = useRef(null);


useEffect(() => {
  const savedTrip = localStorage.getItem("savedTrip");
  if (savedTrip) {
    setTripPlan(savedTrip);
  }
}, []);

  const travelTypes = [
    { id: 1, label: "Train", icon: "🚆" },
    { id: 2, label: "Flight", icon: "✈️" },
    { id: 3, label: "Bus", icon: "🚌" },
    { id: 4, label: "Car", icon: "🚗" },
    { id: 5, label: "Bike", icon: "🏍️" },
    { id: 6, label: "Cruise", icon: "🚢" }
  ];

  const travelOptionsList = [
  { id: 1, title: "Just Me", desc: "A sole traveler exploring", icon: "🙋", people: 1 },
  { id: 2, title: "A Couple", desc: "Two travelers in tandem", icon: "🥂", people: 2 },
  { id: 3, title: "Family", desc: "A group of fun-loving adventurers", icon: "🏡", people: 4 },
  { id: 4, title: "Friends", desc: "A bunch of thrill-seekers", icon: "⛵", people: 5 },
];

  
  const handleDestinationChange = async (e) => {
    setTripPlan("");
    const value = e.target.value;
    setDestination(value);

    if (value.length < 2) {
      setSuggestions([]);
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/autocomplete?text=${encodeURIComponent(value)}`
      );
      const data = await res.json();
      const places = data.features?.map((f) => f.properties.formatted) || [];
      setSuggestions(places);
    } catch (err) {
      console.error("Backend API Error:", err);
    }
  };

  const handleSelect = (place) => {
    setDestination(place);
    setSuggestions([]);
  };

const handleGenerateTrip = async () => {
  if (
    !destination ||
    !days ||
    !selectedBudget ||
    !selectedTravel ||
    !selectedTravelType
  ) {
    setError("⚠️ Please fill all details");
    return;
  }

  setError("");
  setLoading(true);

  try {
    const res = await fetch("http://localhost:5000/api/generate-trip", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        destination,
        days,
        budget: selectedBudget,
        travelType: selectedTravelType,
        travelWith: selectedTravel,
      }),
    });

    const data = await res.json();

    if (!data.result) {
      throw new Error("No trip plan returned");
    }

    setTripPlan(data.result);
    setTimeout(() => {
  tripPlanRef.current?.scrollIntoView({
    behavior: "smooth",
  });
}, 300);

  } catch (error) {
    console.error(error);
    setTripPlan("❌ Failed to generate trip");
  } finally {
    setLoading(false);
  }
};

const handleDownloadPDF = async () => {
  const element = document.getElementById("trip-plan");

  if (!element) return;

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p", "mm", "a4");

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
  pdf.save("AI_Trip_Plan.pdf");
};



  return (
    <div className="sm:px-10 md:px-32 lg:px-56 xl:px-72 px-5 mt-8">
      <h2 className="font-bold text-4xl p-4 pl-0">Share your travel preferences🏕️🌴</h2>
      <p className="mt-1 text-gray-800 text-lg">
        Tell us what kind of trip you're looking for. We’ll personalize your plan
        based on your choices.
      </p>

      <div className="mt-8 flex flex-col gap-5">

        {/* Destination Input */}
        <div>
          <h2 className="text-xl font-medium my-3">Select Your Destination🌏</h2>
          <input
            type="text"
            value={destination}
            onChange={handleDestinationChange}
            placeholder="Type a city..."
            className="border p-2 w-72 rounded"
          />
          {suggestions.length > 0 && (
            <ul className="border mt-1 w-72 bg-white rounded shadow-md max-h-40 overflow-auto">
              {suggestions.map((place, idx) => (
                <li
                  key={idx}
                  onClick={() => handleSelect(place)}
                  className="p-2 cursor-pointer hover:bg-gray-100"
                >
                  {place}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Number of Days Input */}
        <div>
          <h2 className="text-xl font-medium my-3">Number of days📅</h2>
          <input
            type="number"
            value={days}
            onChange={(e) => setDays(e.target.value)}
            placeholder="Ex. 3"
            className="border p-2 w-72 rounded"
          />
        </div>

        {/* Budget Options */}
        <div>
          <h2 className="text-xl font-medium my-3">What is your budget?💰</h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {SelectBudgetOptions.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedBudget(item.id)}
                className={`border rounded-lg p-4 cursor-pointer flex flex-col items-center transition-all text-center
                  ${selectedBudget === item.id
                    ? "border-blue-500 bg-blue-50 shadow-md"
                    : "border-gray-300 hover:shadow"}`}
              >
                <div className="text-3xl">{item.icon}</div>
                <h3 className="font-semibold mt-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

          {/* Traveler Type Selection */}
<div>
  <h2 className="text-xl font-medium my-3">
    Who do you plan on traveling with?🧑🏻‍🤝‍🧑🏻
  </h2>

  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
    {travelOptionsList.map((item) => (
      <div
        key={item.id}
        onClick={() => setSelectedTravel(item.id)}
        className={`border rounded-lg p-4 cursor-pointer flex flex-col items-center 
          transition-all text-center ${
            selectedTravel === item.id
              ? "border-blue-500 bg-blue-50 shadow-md"
              : "border-gray-300 hover:shadow"
          }`}
      >
        <div className="text-3xl">{item.icon}</div>
        <h3 className="font-semibold mt-2">{item.title}</h3>
        <p className="text-gray-600 text-sm">{item.desc}</p>
      </div>
    ))}
  </div>
</div>
              {/* Travel Type Selection */}
        <div>
          <h2 className="text-xl font-medium my-3">How Would You Like to Travel?🚕</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {travelTypes.map((t) => (
              <div
                key={t.id}
                onClick={() => setSelectedTravelType(t.id)}
                className={`border rounded-lg p-4 cursor-pointer flex flex-col items-center text-center transition-all
                  ${selectedTravelType === t.id
                    ? "border-green-500 bg-green-50 shadow-md"
                    : "border-gray-300 hover:shadow"}`}
              >
                <div className="text-3xl">{t.icon}</div>
                <h3 className="font-semibold mt-2">{t.label}</h3>
              </div>
            ))}
          </div>
        </div>
     </div>
   {/* Error Message */}
      {error && (
        <p className="text-red-600 text-center mt-4 font-medium">
          {error}
        </p>
      )}

       {/* Generate Trip */} 

        <div className="mt-10 flex align-middle justify-center">
          <Button onClick={handleGenerateTrip} disabled={loading}>
            {loading ? "Generating Trip..." : "Generate Trip ✨"}
          </Button>

        </div>

        {/* AI Generated Trip Plan */}
       {tripPlan && (
  <div id="trip-plan"
  ref={tripPlanRef}
  className="mt-20 scroll-mt-20">
    <h2 className="text-3xl font-bold text-center mb-8">
      🌍 Your AI Trip Plan
    </h2>

    <div className="space-y-6">
      {parseTripPlan(tripPlan).map((day, index) => (
        <div
          key={index}
          className="bg-white border rounded-xl shadow-sm p-8 hover:shadow-xl transition"
        >
          <h3 className="text-xl font-semibold mb-4 text-blue-800">
            📅 {day.title}
          </h3>
          <ul className="space-y-3 text-gray-800">
            {day.content.split("-").filter(Boolean).map((point, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-lg">✨</span>
                <span>{point.trim()}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </div>
)}

   {tripPlan && (
  <div className="flex flex-wrap justify-center gap-4 mb-6">
    <button
      onClick={() => {
        localStorage.setItem("savedTrip", tripPlan);
        alert("Trip saved successfully 💾");
      }}
      className="px-4 py-2 mt-5 bg-green-600 text-white rounded-lg hover:bg-gray-900 transition"
    >
      💾 Save Trip
    </button>

    <button
      onClick={handleDownloadPDF}
      className="px-4 py-2 mt-5 bg-blue-600 text-white rounded-lg hover:bg-gray-900 transition"
    >
      📄 Download PDF
    </button>

    <button
      onClick={handleGenerateTrip}
      disabled={loading}
      className="px-4 py-2 mt-5 bg-red-500 text-white rounded-lg hover:bg-gray-900 transition"
    >
      🔄 Regenerate Trip
    </button>
  </div>
)}



    </div>
  );
}
export default CreateTrip;