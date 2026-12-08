import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";

export default function InfoBox() {
  let info = {
    city: "Kathmandu",
    feels_like: 14.02,
    humidity: 51,
    temp: 15.12,
    temp_max: 15.12,
    temp_min: 15.12,
    weather: "few clouds",
  };
  return (
    <div><br />
      <h1>Weather-Info</h1> 
      <div className="card">
          <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image="https://images.unsplash.com/photo-1605640840605-14ac1855827b?q=80&w=1033&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
         <div>
            <p>Temparature = {info.temp}&deg; C</p>
            <p>Humidity = {info.humidity}</p>
            <p>Min-Temp ={info.temp_min} </p>
            <p>Max-Temp={info.temp_max} </p>
            <p>The Weather can be described as <b><i>{info.weather}</i></b> and feels like {info.feels_like} &deg; C </p>
           
         </div>
        </Typography>
      </CardContent>
    </Card>
      </div>
    </div>
  );
}
