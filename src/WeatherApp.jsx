import React, { useEffect, useRef, useState } from "react";
import * as echarts from "echarts";
import WeatherBox from "./WeatherBox";
import { format } from "timeago.js";
import "./WeatherApp.css";


const API_KEY = import.meta.env.VITE_API_KEY;

export default function WeatherApp() {
  const chartRef = useRef(null);

  const [city, setCity] = useState("Los Angeles");
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState([]);

  const getWeatherData = async () => {
    try {
      const [currentRes, forecastRes] = await Promise.all([
        fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=imperial`
        ),
        fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=imperial&cnt=10`
        ),
      ]);

      const currentData = await currentRes.json();
      const forecastData = await forecastRes.json();

      setCurrent(currentData);
      setForecast(forecastData.list);
    } catch (err) {
      console.error("API error:", err);
    }
  };

  useEffect(() => {
    getWeatherData();
  }, []);

  useEffect(() => {
    if (!forecast.length) return;
    const chart = echarts.init(chartRef.current);
    chart.setOption({
      tooltip: {},
      xAxis: { data: forecast.map((i) => i.dt_txt) },
      yAxis: {},
      series: [
        {
          type: "line",
          smooth: true,
          areaStyle: { opacity: 0.5 },
          data: forecast.map((i) => i.main.temp),
        },
      ],
    });
    return () => chart.dispose();
  }, [forecast]);

  if (!current) return <h2>Please Wait....</h2>;

  const info = {
    city: current.name,
    temp: ((current.main.temp - 32) * 5 / 9).toFixed(1),
    tempMin: ((current.main.temp_min - 32) * 5 / 9).toFixed(1),
    tempMax: ((current.main.temp_max - 32) * 5 / 9).toFixed(1),
    feelsLike: ((current.main.feels_like - 32) * 5 / 9).toFixed(1),
    humidity: current.main.humidity,
    weather: current.weather[0].description,
  };

  const sunriseTs = new Date(current.sys.sunrise * 1000);
  const sunsetTs = new Date(current.sys.sunset * 1000);

  return (
    <div className="wrapper">
      <div className="left">
        <div className="container">
          <div className="header">
            <div className="date">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </div>

            <div className="searchBar">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                className="searchInput"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
              <button className="searchButton" onClick={getWeatherData}>
                Search
              </button>
            </div>
          </div>

          <div className="sectionTitle">Today Overview</div>
          <p>Wind: {current.wind.speed.toFixed(1)} mph</p>
          <p>
            Lowest / Highest: {Math.round(current.main.temp_min)}˚F /{" "}
            {Math.round(current.main.temp_max)}˚F
          </p>
          <p>Pressure: {current.main.pressure} hpa</p>
          <p>Humidity: {current.main.humidity}%</p>
          <p>Temp: {current.main.temp}˚F</p>
          <p>Feels Like: {current.weather[0].description}</p>

          <div className="sectionTitle">Temperature Forecast</div>
          <div ref={chartRef} style={{ width: "100%", height: "400px" }} />
        </div>
      </div>

      <div className="right">
        <div className="rightContainer">
          <div className="top">
            <div className="location">{current.name}</div>
            <div className="time">
              {new Date().toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "numeric",
              })}
            </div>
          </div>
            <br></br><br></br>
          {/* WEATHER CARD */}
          <WeatherBox info={info} />

          <div className="sectionTitle">Sunrise & Sunset</div>
          <p>
            Sunrise: {sunriseTs.toLocaleTimeString()} ({format(sunriseTs)})
          </p>
          <p>
            Sunset: {sunsetTs.toLocaleTimeString()} ({format(sunsetTs)})
          </p>
        </div>
      </div>
    </div>
  );
}
