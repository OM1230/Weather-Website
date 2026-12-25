
import React, { useState, useEffect } from "react";
import "./Weather.css";

function Weather() {

    const [city, setCity] = useState("Mumbai");
    const [input, setInput] = useState("");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const API_KEY = "0ac01fdc28b249d78fd9d64b043c8016";

    useEffect(() => {

        const controller = new AbortController();

        async function fetchWeather() {

            setLoading(true);
            setError("");
            setWeather(null);

            try {

                const response = await fetch(
                    `https://api.weatherbit.io/v2.0/current?city=${encodeURIComponent(city)}&key=${API_KEY}`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error("Unable to fetch weather data");
                }

                const data = await response.json();

                if (!data.data || data.data.length === 0) {
                    throw new Error("City not found");
                }

                if (!controller.signal.aborted) {
                    setWeather(data.data[0]);
                }

            } catch (error) {

                if (!controller.signal.aborted) {
                    setError(error.message);
                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }

            }
        }

        fetchWeather();

        return () => {
            controller.abort();
        };

    }, [city]);

    function searchWeather(e) {

        e.preventDefault();

        if (input.trim() !== "") {
            setCity(input.trim());
            setInput("");
        }
    }

    return (
        <div className="weather-container">

            <div className="weather-card">

                <h1>Weather Dashboard</h1>
                <p className="subtitle">
                    Check the weather in your city
                </p>

                <form className="search-box" onSubmit={searchWeather}>

                    <input
                        type="text"
                        placeholder="Enter city name"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />

                    <button type="submit">Search</button>

                </form>

                {loading && <p>Loading weather data...</p>}

                {error && <p className="error">{error}</p>}

                {weather && (
                    <div className="weather-info">

                        <h2>
                            {weather.city_name}, {weather.country_code}
                        </h2>

                        <img
                            src={`https://www.weatherbit.io/static/img/icons/${weather.weather.icon}.png`}
                            alt={weather.weather.description}
                        />

                        <h1 className="temperature">
                            {weather.temp}°C
                        </h1>

                        <h3>{weather.weather.description}</h3>

                        <div className="weather-details">

                            <div className="detail">
                                <p>Humidity</p>
                                <h3>{weather.rh}%</h3>
                            </div>

                            <div className="detail">
                                <p>Wind Speed</p>
                                <h3>{weather.wind_spd} m/s</h3>
                            </div>

                            <div className="detail">
                                <p>Feels Like</p>
                                <h3>{weather.app_temp}°C</h3>
                            </div>

                            <div className="detail">
                                <p>UV Index</p>
                                <h3>{weather.uv}</h3>
                            </div>

                            <div className="detail">
                                <p>Sunrise (UTC)</p>
                                <h3>{weather.sunrise}</h3>
                            </div>

                            <div className="detail">
                                <p>Sunset (UTC)</p>
                                <h3>{weather.sunset}</h3>
                            </div>

                        </div>

                    </div>
                )}

                <p className="footer">
                    Powered by Weatherbit API
                </p>

            </div>

        </div>
    );
}

export default Weather;
