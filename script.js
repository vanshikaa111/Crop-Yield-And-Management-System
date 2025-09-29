const cropData = {
  "Wheat": { weather: "Cool and dry", sunlight: "6-8 hours/day", water: "Moderate", fertilizers: "Nitrogen, Phosphorus, Potassium" },
  "Rice": { weather: "Warm and humid", sunlight: "4-6 hours/day", water: "High", fertilizers: "Nitrogen, Potassium" },
  "Maize": { weather: "Warm", sunlight: "6-8 hours/day", water: "Moderate", fertilizers: "Nitrogen, Phosphorus" },
  "Tomato": { weather: "Moderate, 20-25°C", sunlight: "6 hours/day", water: "Moderate", fertilizers: "NPK + Micronutrients" }
};

let crops = [];
let yields = [];

document.addEventListener("DOMContentLoaded", () => {

  const cropForm = document.getElementById("cropForm");
  const cropName = document.getElementById("cropName");
  const cropArea = document.getElementById("cropArea");
  const expectedYield = document.getElementById("expectedYield");

  const recCard = document.getElementById("recommendedCard");
  const recWeather = document.getElementById("recWeather");
  const recSunlight = document.getElementById("recSunlight");
  const recWater = document.getElementById("recWater");
  const recFertilizers = document.getElementById("recFertilizers");

  const cropListDiv = document.getElementById("cropList");

  // Show recommendation when crop is selected
  cropName.addEventListener("change", () => {
    const selected = cropName.value;
    if (selected && cropData[selected]) {
      recWeather.textContent = cropData[selected].weather;
      recSunlight.textContent = cropData[selected].sunlight;
      recWater.textContent = cropData[selected].water;
      recFertilizers.textContent = cropData[selected].fertilizers;
      recCard.style.display = "block";
    } else {
      recCard.style.display = "none";
    }
  });

  // Add crop
  cropForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const selected = cropName.value;
    const area = cropArea.value;
    const expected = expectedYield.value;

    if(selected && cropData[selected]){
      crops.push({
        name: selected,
        area,
        expected,
        weather: cropData[selected].weather,
        sunlight: cropData[selected].sunlight,
        water: cropData[selected].water,
        fertilizers: cropData[selected].fertilizers
      });

      updateCropList();
      cropForm.reset();
      recCard.style.display = "none";
    }
  });

  function updateCropList() {
    cropListDiv.innerHTML = crops.map(c => `
      <div class="card">
        <p><strong>Crop:</strong> ${c.name}</p>
        <p><strong>Area:</strong> ${c.area} acres</p>
        <p><strong>Expected Yield:</strong> ${c.expected} tons</p>
        <p><strong>Weather:</strong> ${c.weather}</p>
        <p><strong>Sunlight:</strong> ${c.sunlight}</p>
        <p><strong>Water:</strong> ${c.water}</p>
        <p><strong>Fertilizers:</strong> ${c.fertilizers}</p>
      </div>
    `).join('');
  }

});
