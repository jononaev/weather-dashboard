import { useState, useEffect } from "react";
import "./App.css";
import { WeatherCard } from "./components/weather/weather";
import { WeatherTimeCard } from "./components/WeatherTime/WeatherTime";

function App() {
  const [data, setData] = useState(null);
  // https://pro.openweathermap.org/data/2.5/forecast/hourly?q=London,us&mode=xml&appid=e92c490312c5ff01c5063ac643621b1e
  useEffect(() => {
    console.log(`Fetching data for ID: ${data}`);
    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=London&appid=e92c490312c5ff01c5063ac643621b1e`
    )
      .then((response) => response.json())
      .then((fetchedData) => setData(fetchedData));
  }, []);

  console.log(data);

  function getDailyForecast() {
    if (!data) return [];
    const daylyData = [];
    const daysOfWeek = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    for (let i = 0; i < data.list.length; i += 8) {
      if (daylyData.length >= 5) break;
      const item = data.list[i];
      const date = new Date(item.dt * 1000);
      const dayOfWeek = daysOfWeek[date.getDay()];
      daylyData.push({
        date: dayOfWeek,
        temp: Math.round(item.main.temp - 273.15),
        description: item.weather[0].description,
        icon: item.weather[0].icon,
      });
    }
    return daylyData;
  }

  const dailyForecast = getDailyForecast();
  return (
    <div className="container">
      {data && (
        <WeatherCard
          temperature={data.list[0].main.temp}
          weatherMain={data.list[0].weather[0].main}
          countryName={data.city.name}
        />
      )}
      {dailyForecast && <WeatherTimeCard dailyForecast={dailyForecast} />}
    </div>
  );
}
export default App;
