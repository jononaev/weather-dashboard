import "./weather.css";
import { MdWbSunny } from "react-icons/md";

export function WeatherCard({ temperature, weatherMain, countryName }) {
  const weatherEmoji = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Snow: "❄️",
    Smoke: "🌫️",
  };
  return (
    <div className="weatherContainer">
      <div className="temperature">
        <span className="degree">{(temperature - 273.15).toFixed(1)}°C</span>
        <p>{countryName}</p>
      </div>
      <div>{<p className="watherText">{weatherEmoji[weatherMain]}</p>}</div>
    </div>
  );
}
