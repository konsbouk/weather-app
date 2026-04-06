import { useState } from "react";
import type { WeatherData } from "./types/weather";
import SearchBar from "./components/SearchBar";
import { fetchWeather } from "./services/weatherService";
import "./App.css";

function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);
    setWeather(null);
    try {
      const data = await fetchWeather(lat, lon);
      setWeather(data);
    } catch {
      setError("City not found. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Weather App</h1>
        <SearchBar onSearch={handleSearch} />
        {loading && <p className="loading">Loading...</p>}
        {error && <p className="error">{error}</p>}
        {weather && (
          <div className="weather-card">
            <h2 className="city-name">{weather.name}</h2>
            <p className="temperature">{Math.round(weather.main.temp)}°C</p>
            <p className="description">{weather.weather[0].description}</p>
            <div className="weather-details">
              <p className="detail-item">
                Feels Like: {Math.round(weather.main.feels_like)}°C
              </p>
              <p className="detail-item">
                Temp min: {Math.round(weather.main.temp_min)}°C
              </p>
              <p className="detail-item">
                Temp max: {Math.round(weather.main.temp_max)}°C
              </p>
              <p className="detail-item">Humidity: {weather.main.humidity}%</p>
              <p className="detail-item">Wind: {weather.wind.speed} m/s</p>
              <p className="detail-item">
                Pressure: {weather.main.pressure} m/s
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
