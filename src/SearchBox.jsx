import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';

export default function SearchBox({updateInfo, loading = false}){
    const [city, setCity] = useState("");
    const [error, setError] = useState(false);
    const [success, setSuccess] = useState(false);
    const API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = import.meta.env.VITE_API_KEY;

    const getWeatherInfo = async()=>{
        try{
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)
            let jsonResponse = await response.json();

            if (!response.ok) {
                throw new Error(jsonResponse.message || 'City not found');
            }

            let result = {
                name : jsonResponse.name,
                temp : jsonResponse.main.temp,
                tempMin : jsonResponse.main.temp_min,
                tempMax : jsonResponse.main.temp_max,
                humidity : jsonResponse.main.humidity,
                feelsLike : jsonResponse.main.feels_like,
                weather : jsonResponse.weather[0].description,
            }
            console.log(result);
            return result;
        }catch(err){
            throw err;
        }

    }

    const handleChange = (event)=>{
         setCity(event.target.value);
         if (error) setError(false);
         if (success) setSuccess(false);
    };

    const handleSubmit = async (event)=>{
        try{
            event.preventDefault();
            if (!city.trim()) {
                setError(true);
                return;
            }

            setError(false);
            setSuccess(false);
            const newInfo = await getWeatherInfo();
            setCity("");
            setSuccess(true);
            updateInfo(newInfo);
        }catch(error){
            console.error('Weather fetch error:', error);
            setError(true);
            setSuccess(false);
        }

    };

    return(
        <div className="SearchBox search-fade-in">
            <form className="search-form" onSubmit={handleSubmit}>
                <div className="search-input">
                    <input
                        type="text"
                        className="search-input-field"
                        placeholder="Enter city name..."
                        value={city}
                        onChange={handleChange}
                        disabled={loading}
                        aria-label="City name"
                    />
                    <SearchIcon className="search-icon" />
                </div>

                <button
                    type="submit"
                    className={`search-button ${loading ? 'loading' : ''}`}
                    disabled={loading || !city.trim()}
                >
                    {loading ? 'Searching...' : '🔍 Search Weather'}
                </button>

                {error && (
                    <div className="search-error">
                        ⚠️ Oops! That doesn't seem like a valid city. Please try again.
                    </div>
                )}

                {success && (
                    <div className="search-success">
                        ✅ Weather data updated successfully!
                    </div>
                )}
            </form>
        </div>
    );
}
