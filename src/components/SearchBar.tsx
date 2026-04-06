import { useState, useRef } from "react";
import { fetchCitySuggestions } from "../services/weatherService";
import type { PhotonSuggestion } from "../types/weather";

interface SearchBarProps {
  onSearch: (lat: number, lon: number) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState<PhotonSuggestion[]>([]);

  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      const results = await fetchCitySuggestions(city);
      if (results.length > 0) {
        const [lon, lat] = results[0].geometry.coordinates;
        onSearch(lat, lon);
      }
    }
  };

  const handleInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCity(value);
    if (value.trim().length > 2) {
      clearTimeout(debounceTimer.current ?? undefined);
      debounceTimer.current = setTimeout(async () => {
        try {
          const results = await fetchCitySuggestions(value);
          setSuggestions(results);
        } catch {
          setSuggestions([]);
        }
      }, 300);
    } else {
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (suggestion: PhotonSuggestion) => {
    const [lon, lat] = suggestion.geometry.coordinates;
    setCity(suggestion.properties.name);
    setSuggestions([]);
    onSearch(lat, lon);
  };
  return (
    <div className="search-wrapper">
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          className="search-input"
          type="text"
          value={city}
          onChange={handleInputChange}
          placeholder="Search for a city..."
        />
      </form>
      {suggestions.length > 0 && (
        <ul className="suggestion-list">
          {suggestions.map((f, index) => (
            <li
              key={index}
              className="suggestion-item"
              onClick={() => handleSuggestionClick(f)}
            >
              {f.properties.name}
              {f.properties.state ? `, ${f.properties.state}` : ""}
              {f.properties.country ? `, ${f.properties.country}` : ""}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;
