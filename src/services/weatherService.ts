import type { WeatherData, PhotonSuggestion } from "../types/weather";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5/";
// const GEO_URL = "https://api.openweathermap.org/geo/1.0/";

export const fetchWeather = async (
  lat: number,
  lon: number,
): Promise<WeatherData> => {
  const response = await fetch(
    `${BASE_URL}weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
  );
  if (!response.ok) {
    throw new Error("City not found");
  }
  const data: WeatherData = await response.json();
  return data;
};

export const fetchCitySuggestions = async (
  city: string,
): Promise<PhotonSuggestion[]> => {
  const response = await fetch(
    `https://photon.komoot.io/api/?q=${city}&limit=5&layer=city`,
    {
      headers: {
        "Accept-Language": "en",
      },
    },
  );

  if (!response.ok) {
    throw new Error("Could not fetch suggestions");
  }
  const data = await response.json();
  return data.features as PhotonSuggestion[];
};
