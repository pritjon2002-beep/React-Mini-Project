import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";


export default function SearchBox({updateInfo}) {
  const [city, setCity] = useState("");
  const [error, setError] = useState(false);
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "1c7f02ddc1e9c17dc2af85fb76bf8bff";

  let getWeatherInfo = async (searchCity) => {
           let response = await fetch(`${API_URL}?q=${encodeURIComponent(searchCity)}&appid=${API_KEY}&units=metric`)
          if(!response.ok){
            throw new Error("city not found")
          }
           let jsonResponse = await response.json();
      console.log(jsonResponse);

      let result = {
        city: jsonResponse.name,
        temp: jsonResponse.main.temp,
        temp_min: jsonResponse.main.temp_min,
        temp_max: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feels_like: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
      };
      console.log(result);
      return result;
  };

  let handleChange = (event) => {
    setCity(event.target.value);
  };

  let handleSubmit = async(event) => {
    event.preventDefault();
    try{
      setError(false);
     console.log(city);
    let newInfo = await getWeatherInfo(city);
    updateInfo(newInfo);
    setCity("");
   }catch(err){
    setError(true)
    setCity("")
   }
  };

  return (
    <div className="SearchBox">
      <form action="" onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          value={city}
          onChange={handleChange}
          required
        />
        <br />
        <br />
        <Button variant="contained" type="submit">
          Search
        </Button>
      </form>
      {error && <p>NO such place available</p>}
    </div>
  );
}
