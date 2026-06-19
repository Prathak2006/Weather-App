import "./WeatherApp.css"
import Searchbox from './Searchbox';
import { useState } from 'react';
import InfoBox from './InfoBox';

export default function WeatherApp() {
    let [weatherInfo, setWeatherInfo] = useState({
        city: "indore",
        temp: "31.03",
        min_temp: "31.03",
        max_temp: "31.03",
        humidity: "43",
        feels_like: "31.41",
        weather: "scattered clouds"
    });
    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }
    return (
        <div className='WeatherApp'>
            <h1>Weather App </h1>
            <Searchbox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
            <h3>"Data may not be fully accurate , actual weather conditions may vary."</h3>
        </div>
    );
}