export interface WeatherCondition {
  description: string;
  icon: string;
  main: string;
}

export interface MainWeatherData {
  temp: number;
  pressure: number;
  humidity: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
}

export interface Wind {
  speed: number;
}

export interface Coord {
  lon: number;
  lat: number;
}

export interface PhotonSuggestion {
  geometry: {
    coordinates: [number, number];
  };
  properties: {
    name: string;
    country?: string;
    state?: string;
  };
}

export interface WeatherData {
  name: string;
  weather: WeatherCondition[];
  main: MainWeatherData;
  wind: Wind;
  coord: Coord;
}
