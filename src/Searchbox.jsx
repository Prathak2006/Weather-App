import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import { useState } from 'react';
import "./SearchBox.css"

export default function Searchbox({ updateInfo }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);

    const Api_Url = "https://api.openweathermap.org/data/2.5/weather?";
    const Api_Key = import.meta.env.VITE_WEATHER_API_KEY;

    let getWeatherData = async () => {
        try {
            let response = await fetch(`${Api_Url}q= ${city}&appid=${Api_Key}&units=metric `);
            let jsonRes = await response.json();

            let result = {
                city: city,
                temp: jsonRes.main.temp,
                min_temp: jsonRes.main.temp_min,
                max_temp: jsonRes.main.temp_max,
                humidity: jsonRes.main.humidity,
                feels_like: jsonRes.main.feels_like,
                weather: jsonRes.weather[0].description
            };

            return result;
        }
        catch (err) {
            throw err;
        }

    }


    let handleChange = (event) => {
        setCity(event.target.value);
    }
    let handleSubmit = async (event) => {
        try {
            event.preventDefault();

            setCity("");
            let newInfo = await getWeatherData();
            updateInfo(newInfo);
        }
        catch (err) {
            setError(true);
        }
    };
    return (
        <div className='SearchBox'>

            <form onSubmit={handleSubmit} >
                <TextField id="city" label="Search for any city " variant="outlined" required value={city} onChange={handleChange} sx={{
                    '& .MuiInputLabel-root': {
                        color: 'white',
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                        color: 'orange',
                    },
                    '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                            borderColor: 'orange',
                        },
                        '&.Mui-focused fieldset': {
                            borderColor: 'orange',
                        },
                    },
                    '& .MuiInputBase-input': {
                        color: 'white',
                    },
                }} />
                <br /> <br />
                <Button type="submit " variant="contained">Search</Button>
                <br />
                {error && <Alert severity="error">No Such Place In Our API </Alert>}

            </form>
        </div>
    )
}