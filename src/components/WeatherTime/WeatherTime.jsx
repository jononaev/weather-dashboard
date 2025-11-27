import "./WeatherTime.css";
import { MdWbSunny } from "react-icons/md";
import { BsCloudSnow } from "react-icons/bs";
import { WiNightRainMix } from "react-icons/wi";
import { TiWeatherCloudy } from "react-icons/ti";
import { WiDayCloudyWindy } from "react-icons/wi";

export function WeatherTimeCard({ dailyForecast }) {
  return (
    <div className="timeContainer">
      {dailyForecast.map((item, index) => (
        <div className="week" key={index}>
          <span className="day">
            {(item.temp - 273.15).toFixed(1)}°C <p>{item.date}</p>
          </span>
          <img
            src={`https://openweathermap.org/img/wn/${item.icon}@2x.png`}
            alt={item.description}
            className="weather-icon"
          />
          {/* <span className="day">
          -21° <BsCloudSnow className="BsCloudSnow" /> <p>Tue</p>
        </span>
        <span className="day">
          1° <WiNightRainMix className="BsCloudSnow" /> <p>Wed</p>
        </span>
        <span className="day">
          11° <TiWeatherCloudy className="TiWeatherCloudy" /> <p>Thu</p>
        </span>
        <span className="day">
          6° <WiDayCloudyWindy className="WiDayCloudyWindy" /> <p>Fri</p>
        </span> */}
        </div>
      ))}
    </div>
  );
}
