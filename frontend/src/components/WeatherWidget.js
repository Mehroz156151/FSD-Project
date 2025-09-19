import React, { useEffect, useState } from "react";
import axios from "axios";

function WeatherWidget() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/weather").then((res) => {
      setWeather(res.data);
    });
  }, []);

  if (!weather) return <div className="card">Loading weather...</div>;

  return (
    <div className="card">
      <h3>🌤 Weather</h3>
      <p>{weather.city}</p>
      <p>{weather.temperature}°C</p>
      <p>{weather.condition}</p>
      <img
        alt="icon"
        src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
      />
    </div>
  );
}

export default WeatherWidget;
