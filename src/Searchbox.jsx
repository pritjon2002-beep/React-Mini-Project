import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";

export default function SearchBox() {
    let [city, setCity] = useState("");
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "1c7f02ddc1e9c17dc2af85fb76bf8bff";

    let getWeatherInfo = async (searchCity) => {
         try {
        let response = await fetch(
            `${API_URL}?q=${encodeURIComponent(searchCity)}&appid=${API_KEY}&units=metric`
        );

        let jsonResponse = await response.json();

        if (!response.ok) {
            throw new Error(jsonResponse.message);
        }

        console.log(jsonResponse);

        let result = {
            temp: jsonResponse.main.temp,
            temp_min: jsonResponse.main.temp_min,
            temp_max: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feels_like: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description,
            
        }
        console.log(result);

    } catch (error) {
        console.log("Error:", error.message);
    }
       
    
    }

    let handleChange = (event) => {
        setCity(event.target.value);
    }

    let handleSubmit = (event) => {
        event.preventDefault();
        console.log(city);
        getWeatherInfo(city);
        setCity("");
        
    }

  return (
    <div className="SearchBox">
      <h1>Search For The Weather</h1>
     <form action="" onSubmit={handleSubmit}>
         <TextField id="city" label="City Name" variant="outlined" value={city} onChange={handleChange} required />
      <br />
      <br />
      <Button variant="contained" type="submit">
        Search
      </Button>
     </form>
    </div>
  );
}
