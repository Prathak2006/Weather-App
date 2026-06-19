import Card from '@mui/material/Card';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import Typography from '@mui/material/Typography';
import SunnyIcon from '@mui/icons-material/Sunny';
import "./InfoBox.css"

export default function InfoBox({ info }) {

    const Cold_url = "https://images.unsplash.com/photo-1516570969219-39e111752e7c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const Hot_url = "https://images.unsplash.com/photo-1622666477702-8e7babc34c47?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const Rainy_url = "https://images.unsplash.com/photo-1610741083757-1ae88e1a17f7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    return (
        <div className="infobox">
            <h3> Weather Info - {info.weather}   </h3>

            <div className="cardcontainer">
                <Card sx={{ maxWidth: 345 }}>
                    <CardMedia
                        sx={{ height: 140 }}
                        image={info.humidity > 80 ? Rainy_url : (info.temp > 15 ? Hot_url : Cold_url)}
                        title="green iguana"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {info.city}  {info.humidity > 80 ? <ThunderstormIcon /> : (info.temp > 15 ? <SunnyIcon /> : <AcUnitIcon />)}
                        </Typography>
                        <Typography variant="body2" component="span" sx={{ color: 'text.secondary' }}>
                            <p>Temperature = {info.temp}&deg;C</p>
                            <p> Min Temperature = {info.min_temp}&deg;C</p>
                            <p>Max Temperature = {info.max_temp}&deg;C</p>
                            <p>Humidity = {info.humidity}</p>
                            <p>The weather can be decribed as<i> {info.weather} </i>and feels like {info.feels_like}&deg;C</p>

                        </Typography>
                    </CardContent>

                </Card>
            </div>

        </div>
    )
}