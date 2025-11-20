import { useState } from "react";
import './App.css'

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "4f8d32ce75a9c2b4d795ed95d619ac76"; // Replace with your OpenWeatherKey

  const fetchWeather = async () => {
    if (!city) {
      setError("Enter a city name!");
      return;
    }
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        setError("City not found");
        setWeather(null);
        return;
      }

      const data = await response.json();
      setWeather(data);
      setError("");
    } catch (err) {
      setError("Something went wrong");
    }
  };

  return (
    <div className="container">
      <h2 className="heading">⛅Weather App⛅</h2>

      <div>
        <input
          className="input"
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button className="button" onClick={fetchWeather}>
          Search
        </button>
      </div>

      {error && <p classname="error">{error}</p>}

      {weather && (
        <div className="card">
          <h3>{weather.name}</h3>
          <p>{weather.weather[0].description.toUpperCase()}</p>
          <h1>{weather.main.temp}°C</h1>
        </div>
      )}
    </div>
  );
}

export default App;
