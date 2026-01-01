import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

/* ---------- GEOAPIFY AUTOCOMPLETE ---------- */
app.get("/api/autocomplete", async (req, res) => {
  try {
    const text = req.query.text;

    const url = `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(
      text
    )}&limit=5&apiKey=${process.env.GEOAPIFY_API_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Autocomplete failed" });
  }
});

/* ---------- AI TRIP GENERATION (OPENROUTER) ---------- */
app.post("/api/generate-trip", async (req, res) => {
  const { destination, days, budget, travelType, travelWith } = req.body;

  const prompt = `
Create a ${days}-day travel itinerary.

Destination: ${destination}
Budget: ${budget}
Travel mode: ${travelType}
Traveling with: ${travelWith}

Include:
- Day-wise plan
- Places to visit
- Local food suggestions
- Budget tips
Use simple language.
`;

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "HTTP-Referer": "http://localhost:5173",
          "X-Title": "AI Trip Planner",
        },
        body: JSON.stringify({
          model: "openai/gpt-3.5-turbo",
          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
        }),
      }
    );

    const data = await response.json();

    console.log("🟢 OpenRouter response:", JSON.stringify(data, null, 2));

    const text = data?.choices?.[0]?.message?.content;

    if (!text) {
      return res.status(500).json({
        error: "No response from AI",
        raw: data,
      });
    }

    res.json({ result: text });
  } catch (error) {
    console.error("❌ AI generation failed:", error);
    res.status(500).json({ error: "AI generation failed" });
  }
});


app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
