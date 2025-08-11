const API_KEY = "76c298b57ee64ab4a5c132507250507";

function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) {
    alert("Please enter a city name.");
    return;
  }

  const url = `http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=yes`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.error) {
        alert("City not found.");
        return;
      }

      document.getElementById("weatherResult").classList.remove("hidden");
      document.getElementById("cityName").textContent = data.location.name + ", " + data.location.country;
      document.getElementById("tempC").textContent = data.current.temp_c;
      document.getElementById("condition").textContent = data.current.condition.text;
      document.getElementById("humidity").textContent = data.current.humidity;
      document.getElementById("wind").textContent = data.current.wind_kph;
      document.getElementById("icon").src = "https:" + data.current.condition.icon;
    })
    .catch(error => {
      alert("Error fetching weather data.");
      console.error(error);
    });
}
