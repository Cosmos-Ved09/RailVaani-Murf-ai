const express = require("express");
const axios = require("axios");
const cors = require("cors");
const app = express();
const PORT = 3000;

const MURF_API_KEY = "ap2_2d4136f9-19f5-4f13-a076-a075a91a056c"; // (your real key)



app.use(cors());
app.use(express.json());

app.use(express.static("client"));


// 🎙️ Murf voice generation
app.post("/generate", async (req, res) => {
  const { text, voice } = req.body;

  try {
    const response = await axios.post("https://api.murf.ai/v1/speech/generate", {
  text,
  voiceId: voice,
  speed: 0.40,         // ✅ slower speech
  pitch: 0.90,          // optional, keep same
  sampleRate: 24000    // optional, default
}, {
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "api-key": MURF_API_KEY,
      },
    });

    res.json({ audioUrl: response.data.audioFile }); // ✅ use `audioFile` from Murf
  } catch (err) {
    console.error("Murf API Error:", err.response?.data || err.message);
    res.status(500).json({ error: "Failed to generate voice from Murf." });
  }
});

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/client/index.html");
});


app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

