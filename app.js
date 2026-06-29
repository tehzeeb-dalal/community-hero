const GEMINI_API_KEY = "REPLACE_WITH_YOUR_KEY";

let userLocation = null;

document.getElementById("photo-input").addEventListener("change", function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const preview = document.getElementById("photo-preview");
      preview.src = e.target.result;
      preview.style.display = "block";
    };
    reader.readAsDataURL(file);
  }
});

document.getElementById("location-btn").addEventListener("click", function () {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(function (pos) {
      userLocation = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude
      };
      document.getElementById("location-text").textContent =
        "Lat: " + userLocation.lat.toFixed(4) + ", Lng: " + userLocation.lng.toFixed(4);
    });
  } else {
    alert("Geolocation is not supported by your browser.");
  }
});

document.getElementById("submit-btn").addEventListener("click", async function () {
  const description = document.getElementById("description").value;

  if (!description) {
    alert("Please describe the issue first.");
    return;
  }

  this.textContent = "Analyzing with AI...";
  this.disabled = true;

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1alpha/models/gemini-2.0-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": GEMINI_API_KEY
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are an AI assistant for a community issue reporting app.
A citizen has reported this issue: "${description}"

Please respond in this exact format:
Category: [one of: Pothole, Water Leak, Broken Streetlight, Garbage, Other]
Priority: [one of: High, Medium, Low]
Summary: [one sentence summary suitable for local authorities]`
            }]
          }]
        })
      }
    );

    const data = await response.json();
    console.log("API response:", JSON.stringify(data));

    const text = data.candidates[0].content.parts[0].text;
    const lines = text.trim().split("\n");
    document.getElementById("ai-category").textContent = lines[0] || "";
    document.getElementById("ai-priority").textContent = lines[1] || "";
    document.getElementById("ai-summary").textContent = lines[2] || "";
    document.getElementById("ai-result").style.display = "block";

  } catch (error) {
    alert("Something went wrong. Check your API key and try again.");
    console.error(error);
  }

  this.textContent = "Submit Issue";
  this.disabled = false;
});