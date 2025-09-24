import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import "./InfoBox.css"
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import CloudIcon from '@mui/icons-material/Cloud';
import GrainIcon from '@mui/icons-material/Grain';
import OpacityIcon from '@mui/icons-material/Opacity';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import AirIcon from '@mui/icons-material/Air';

export default function InfoBox({info}){
    const HOT_URL = "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=3132&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const RAIN_URL = "https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const COLD_URL = "https://plus.unsplash.com/premium_photo-1737797470874-e90a94b24944?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    const getWeatherIcon = () => {
        const weather = info.weather.toLowerCase();
        if (weather.includes('rain') || weather.includes('storm') || weather.includes('thunder')) {
            return <ThunderstormIcon className="weather-icon" />;
        }
        if (weather.includes('clear') || weather.includes('sun')) {
            return <WbSunnyIcon className="weather-icon" />;
        }
        if (weather.includes('cloud')) {
            return <CloudIcon className="weather-icon" />;
        }
        if (weather.includes('snow')) {
            return <AcUnitIcon className="weather-icon" />;
        }
        return <SunnyIcon className="weather-icon" />;
    };

    const getWeatherTheme = () => {
        const weather = info.weather.toLowerCase();
        if (weather.includes('rain') || weather.includes('storm') || weather.includes('thunder')) {
            return 'weather-rainy';
        }
        if (weather.includes('clear') || weather.includes('sun')) {
            return 'weather-sunny';
        }
        if (weather.includes('cloud')) {
            return 'weather-cloudy';
        }
        if (weather.includes('snow')) {
            return 'weather-snowy';
        }
        return 'weather-sunny';
    };

    const getBackgroundImage = () => {
        if (info.humidity > 80) return RAIN_URL;
        if (info.temp > 25) return HOT_URL;
        if (info.temp < 5) return COLD_URL;
        return HOT_URL;
    };

    const getTemperatureColor = () => {
        if (info.temp >= 30) return '#ef4444'; // Hot
        if (info.temp >= 20) return '#f59e0b'; // Warm
        if (info.temp >= 10) return '#10b981'; // Cool
        return '#06b6d4'; // Cold
    };

    return(
        <div className="InfoBox weather-fade-in">
            <div className={`weather-card ${getWeatherTheme()}`}>
                <img
                    src={getBackgroundImage()}
                    alt="Weather background"
                    className="weather-background"
                />

                <div className="weather-content">
                    <div className="weather-header">
                        <h2 className="weather-city">{info.name}</h2>
                        {getWeatherIcon()}
                    </div>

                    <p className="weather-description">{info.weather}</p>

                    <div className="weather-temp-main" style={{ color: getTemperatureColor() }}>
                        {info.temp}°C
                    </div>

                    <div className="weather-stats">
                        <div className="weather-stat">
                            <ThermostatIcon className="weather-stat-icon" />
                            <div className="weather-stat-content">
                                <span className="weather-stat-label">Feels Like</span>
                                <span className="weather-stat-value">{info.feelsLike}°C</span>
                            </div>
                        </div>

                        <div className="weather-stat">
                            <OpacityIcon className="weather-stat-icon" />
                            <div className="weather-stat-content">
                                <span className="weather-stat-label">Humidity</span>
                                <span className="weather-stat-value">{info.humidity}%</span>
                            </div>
                        </div>

                        <div className="weather-stat">
                            <GrainIcon className="weather-stat-icon" />
                            <div className="weather-stat-content">
                                <span className="weather-stat-label">Min Temp</span>
                                <span className="weather-stat-value">{info.tempMin}°C</span>
                            </div>
                        </div>

                        <div className="weather-stat">
                            <AirIcon className="weather-stat-icon" />
                            <div className="weather-stat-content">
                                <span className="weather-stat-label">Max Temp</span>
                                <span className="weather-stat-value">{info.tempMax}°C</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
