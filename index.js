function lastLocation() {
  let savedCity = localStorage.getItem("lastCity") || "London"; // default city
  return function(newCity) {
    if (newCity) {
      savedCity = newCity;
      localStorage.setItem("lastCity", newCity); // persist it
    }
    return savedCity;
  };
}
const rememberCity = lastLocation();

// Fetch weather data with async/await 
async function fetchWeather(city) {
  const apiKey = "cd3743774abcf97209b5c6f715040455"; 
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;


  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found or API error");
    }
    const data = await response.json();
    return data; // Promise resolved
  } catch (error) {
    throw error; // Promise rejected
  }
}

// Update UI and use callback
async function updateWeather(city, callback) {
  const weatherDiv = document.getElementById("weather");

  try {
    const data = await fetchWeather(city);
    weatherDiv.innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p>🌡 Temperature: ${data.main.temp}°C</p>
      <p>☁ Weather: ${data.weather[0].description}</p>
      <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
    `;

    rememberCity(city); // save last city
    if (callback) callback(data); // execute callback
  } catch (error) {
    weatherDiv.innerHTML = `<p class="error">❌ ${error.message}</p>`;
  }
}

// Handle button click
document.getElementById("getWeather").addEventListener("click", () => {
  const city = document.getElementById("city").value.trim();
  if (city) {
    updateWeather(city, (data) => {
      console.log(`✅ Weather updated for ${data.name}`);
    });
  } else {
    document.getElementById("weather").innerHTML =
      `<p class="error">❌ Please enter a city name</p>`;
  }
});

// Load last searched city automatically
window.onload = () => {
  const lastCity = rememberCity(); // get saved city
  updateWeather(lastCity, (data) => {
    console.log(`🔄 Auto-loaded weather for ${data.name}`);
  });
};
