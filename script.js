document.getElementById("announceForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const trainNo = document.getElementById("trainNo").value.trim();
  const trainNoSpoken = trainNo.split("").join(" ");

  const trainName = document.getElementById("trainName").value.trim();
  const statusMsg = document.getElementById("statusMessage");

  if (!/^\d{5}$/.test(trainNo)) {
    statusMsg.textContent = "❌ Train number must be exactly 5 digits!";
    return;
  }
  if (!trainName) {
    statusMsg.textContent = "❌ Please enter the train name!";
    return;
  }

  const source = document.getElementById("source").value.trim();
  const destination = document.getElementById("destination").value.trim();
  const via = document.getElementById("via").value.trim();
  const platform = document.getElementById("platform").value.trim();
  const timeInput = document.getElementById("timeInput").value.trim();
  const ampm = document.getElementById("ampm").value;

  // Validate time format
  if (!/^\d{1,2}:\d{2}$/.test(timeInput)) {
    statusMsg.textContent = "❌ Invalid time format! Use hh:mm";
    return;
  }

  let [hour, minute] = timeInput.split(":").map(Number);
  if (hour > 12 || hour < 1 || minute > 59) {
    statusMsg.textContent = "❌ Please enter valid hour (1-12) and minute (0-59)";
    return;
  }

  // Convert to 24-hour format (internal use)
  let hour24 = hour;
  if (ampm === "PM" && hour !== 12) hour24 += 12;
  if (ampm === "AM" && hour === 12) hour24 = 0;

  const time = `${hour24.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
  const timeSpoken = `${hour}:${minute.toString().padStart(2, "0")} ${ampm}`;

  const type = document.getElementById("type").value;
  const mode = document.getElementById("mode").value;
  const delayHours = parseInt(document.getElementById("delayHours").value) || 0;
  const delayMinutes = parseInt(document.getElementById("delayMinutes").value) || 0;

  const viaFormatted = via.split(",").map(s => s.trim()).join(", ");
  let delayTextEng = "", delayTextHin = "";
  if (mode === "delayed") {
    if (delayHours && delayMinutes) {
      delayTextEng = `is delayed by ${delayHours} hour(s) and ${delayMinutes} minute(s).`;
      delayTextHin = `${delayHours} घंटे और ${delayMinutes} मिनट विलंबित है।`;
    } else if (delayHours) {
      delayTextEng = `is delayed by ${delayHours} hour(s).`;
      delayTextHin = `${delayHours} घंटे विलंबित है।`;
    } else if (delayMinutes) {
      delayTextEng = `is delayed by ${delayMinutes} minute(s).`;
      delayTextHin = `${delayMinutes} मिनट विलंबित है।`;
    } else {
      delayTextEng = `is delayed.`;
      delayTextHin = `विलंबित है।`;
    }
  }

  

  // 🎙️ English announcement
  const engText = (mode === "delayed")
    ? `Ladies and gentlemen, we regret to inform you that train number ${trainNoSpoken}, ${trainName}, from ${source} to ${destination} ${delayTextEng} We apologize for the inconvenience.".`
    : (type === "arrival")
      ? `May I have your attention please! Train number ${trainNoSpoken}, ${trainName}, from ${source} to ${destination}, via ${viaFormatted}, is arriving at platform number ${platform} at ${timeSpoken}.`
      : `May I have your attention please! Train number ${trainNoSpoken}, ${trainName}, from ${source} to ${destination}, via ${viaFormatted}, will depart from platform number ${platform} at ${timeSpoken}.`;

  // 🔊 Hindi announcement
  const hinText = (mode === "delayed")
    ? `कृपया ध्यान दें! गाड़ी संख्या ${trainNoSpoken}, ${trainName}, ${source} से ${destination} के लिए, ${delayTextHin} कृपया जानकारी लेते रहें।`
    : (type === "arrival")
      ? `यात्रीगण कृपा ध्यान दीजिए, गाड़ी संख्या ${trainNoSpoken}, ${trainName}, ${source} से चलकर ${destination} के लिए, ${viaFormatted} होते हुए प्लेटफ़ॉर्म नंबर ${platform} पर ${time} बजे आ रही है।`
      : `यात्रीगण कृपा ध्यान दीजिए, गाड़ी संख्या ${trainNoSpoken}, ${trainName}, ${source} से चलकर ${viaFormatted} के रास्ते ${destination} प्लेटफ़ॉर्म नंबर ${platform} से ${time} बजे प्रस्थान करेगी।`;

  try {
    statusMsg.textContent = "🔄 Generating announcement...";
    await playVoice(engText, "en-US-natalie");
    await playVoice(hinText, "hi-IN-shaan");
    statusMsg.textContent = "✅ Announcement Played!";
    saveAnnouncement(engText, hinText);
  } catch (err) {
    console.error(err);
    statusMsg.textContent = "❌ " + err.message;
  }
});

async function playVoice(text, voiceId) {
  const res = await fetch("http://localhost:3000/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, voice: voiceId })
  });
  const data = await res.json();
  if (!data.audioUrl) throw new Error("Failed to generate voice");
  const audio = new Audio(data.audioUrl);
  await audio.play();
  await new Promise(resolve => audio.onended = resolve);
}

function saveAnnouncement(eng, hin) {
  const history = JSON.parse(localStorage.getItem("announcements") || "[]");
  history.unshift({ eng, hin });
  localStorage.setItem("announcements", JSON.stringify(history));
  displayHistory();
}

function displayHistory() {
  const history = JSON.parse(localStorage.getItem("announcements") || "[]");
  const list = document.getElementById("historyList");
  list.innerHTML = "";

  history.forEach((entry, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>📢 Announcement ${index + 1}</strong><br/>
      <em>EN:</em> ${entry.eng}<br/>
      <em>HI:</em> ${entry.hin}<br/>
      <button class="replayBtn">🔁 Replay</button>
      <button class="deleteBtn">🗑️ Delete</button>
    `;

    li.querySelector(".replayBtn").addEventListener("click", async () => {
      document.getElementById("statusMessage").textContent = "🔄 Replaying announcement...";
      try {
        await playVoice(entry.eng, "en-US-natalie");
        await playVoice(entry.hin, "hi-IN-shaan");
        document.getElementById("statusMessage").textContent = "✅ Replayed!";
      } catch (err) {
        document.getElementById("statusMessage").textContent = "❌ Error replaying.";
      }
    });

    li.querySelector(".deleteBtn").addEventListener("click", () => {
      const updated = history.filter((_, i) => i !== index);
      localStorage.setItem("announcements", JSON.stringify(updated));
      displayHistory();
    });

    list.appendChild(li);
  });
}

document.getElementById("clearHistory").addEventListener("click", () => {
  localStorage.removeItem("announcements");
  displayHistory();
});

displayHistory();
