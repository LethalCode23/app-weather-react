
import { useState } from 'react';
import './WeatherApp.css';

export const WeatherApp = () => {

    const [city, setCity] = useState('');
    const [weatherData, setWeatherData] = useState(null);

    const URL_BASE = 'https://api.openweathermap.org/data/2.5/weather';
    const API_KEY = 'your_api_key_here'; // Reemplaza con tu propia API key de OpenWeatherMap

    /* Para lograr obtener grados Celsius debemos restar este número a los grados kelvin */
    const difKelvin = 273.15;

    const fetchWeather = async () => {

        try {

            const response = await fetch(`${URL_BASE}?q=${city}&appid=${API_KEY}`);
            const data = await response.json();

            console.log(data);
            setWeatherData(data);
        } catch (e) {
            console.error('Error fetching weather data:', e);
        }
    }

    const handleCityChange = (e) => {
        setCity(e.target.value);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        fetchWeather();
    }

    return (
        <div className="container">
            <h1>Weather App</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="City"
                    value={city}
                    onChange={handleCityChange}
                />
                <button type="submit">Search</button>
            </form>

            {weatherData && (

                <div className="weather-info">

                    <h2>{weatherData.name}, {weatherData.sys.country}</h2>
                    <p>La temperatura actual es {Math.floor(weatherData.main.temp - difKelvin)} °C</p>
                    <p>La condición meteorológica actual: {weatherData.weather[0].description}</p>

                    <img src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`} 
                        alt={weatherData.weather[0].description} />
                </div>
            )}
        </div>
    )
}