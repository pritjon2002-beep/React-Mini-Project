import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import SunnyIcon from '@mui/icons-material/Sunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import "./InfoBox.css";

export default function InfoBox({info}) {
  let INIT_URL = "https://images.unsplash.com/photo-1604949210966-9440c324823f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  let HOT_URL = "https://images.unsplash.com/photo-1781625195617-6c099d471f9f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  let COLD_URL = "https://plus.unsplash.com/premium_photo-1671127303910-754ac2224c7a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
   let RAIN_URL = "https://media.istockphoto.com/id/472784066/photo/monsoon-over-kolkata.webp?a=1&b=1&s=612x612&w=0&k=20&c=tBFS70k3IOnu9KTQpTvaX4YcYlAopW1McMzTh1IbQ-c="

  // let hot_icon = SunnyIcon;
  // let cold_icon = AcUnitIcon;
  // let rain_icon = ThunderstormIcon;

  return (
    <div><br />
      <h1>Weather-Info</h1> 
      <div className="card">
          <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city} &nbsp;<i>{info.humidity > 80 ? <ThunderstormIcon /> : info.temp > 15 ? <SunnyIcon /> : <AcUnitIcon />} </i>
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
