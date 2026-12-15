import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./Searchbox";

export default function WeatherApp(){
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Kathmandu",
    feels_like: 14.02,
    humidity: 51,
    temp: 15.12,
    temp_max: 15.12,
    temp_min: 15.12,
    weather: "few clouds",
    })

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }
    return(
        <div>
            <SearchBox updateInfo = {updateInfo} />
            <InfoBox  info = {weatherInfo} />
        </div>
    )
}