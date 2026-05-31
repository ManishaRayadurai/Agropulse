import { useState } from "react";
import "./Weather.css";

function Weather() {

  const weatherData = [
    {
      temp: "29°C",
      humidity: "65%",
      wind: "12 km/hr",
      condition: "Partly Cloudy",
      advice: "🌱 Good day for irrigation."
    },

    {
      temp: "34°C",
      humidity: "50%",
      wind: "10 km/hr",
      condition: "Sunny",
      advice: "☀️ Water crops during morning or evening."
    },

    {
      temp: "25°C",
      humidity: "80%",
      wind: "18 km/hr",
      condition: "Rainy",
      advice: "🌧 Rain expected. Avoid irrigation."
    }
  ];

  const [weather, setWeather] = useState(weatherData[0]);

  const refreshWeather = () => {
    const random =
      Math.floor(Math.random() * weatherData.length);

    setWeather(weatherData[random]);
  };

  return (
    <div className="weather-page">

      <h1>🌦 Weather Dashboard</h1>

      <div className="weather-container">

        <div className="weather-card">
          <h2>🌡 Temperature</h2>
          <p>{weather.temp}</p>
        </div>

        <div className="weather-card">
          <h2>💧 Humidity</h2>
          <p>{weather.humidity}</p>
        </div>

        <div className="weather-card">
          <h2>🌬 Wind Speed</h2>
          <p>{weather.wind}</p>
        </div>

        <div className="weather-card">
          <h2>☁️ Condition</h2>
          <p>{weather.condition}</p>
        </div>

      </div>

      <button
        className="refresh-btn"
        onClick={refreshWeather}
      >
        Refresh Weather
      </button>

      <div className="advice-card">
        <h2>🌱 Farming Advice</h2>
        <p>{weather.advice}</p>
      </div>

    </div>
  );
}

export default Weather;