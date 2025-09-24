import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react";
import "./App.css"

export default function WeatherApp(){
    const [weatherInfo, setWeatherInfo] = useState({
        feelsLike: 35.28,
        humidity: 69,
        name: "WonderLand",
        temp: 30.2,
        tempMax: 30.2,
        tempMin: 30.2,
        weather: "overcast clouds"
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const updateInfo = async (newInfo) => {
        setLoading(true);
        setError(null);
        try {
            // Simulate API delay for better UX
            await new Promise(resolve => setTimeout(resolve, 500));
            setWeatherInfo(newInfo);
        } catch (err) {
            setError("Failed to update weather information");
        } finally {
            setLoading(false);
        }
    }

    return(
        <div className="weather-app-container app-fade-in">
            <div className="app-header">
                <h1 className="app-title">WeatherWise</h1>
                <p className="app-subtitle">Discover the weather in your city</p>
            </div>

            <div className="app-main">
                {error && (
                    <div className="app-error">
                        <h3>⚠️ Oops!</h3>
                        <p>{error}</p>
                        <button onClick={() => setError(null)} className="btn-primary">
                            Try Again
                        </button>
                    </div>
                )}

                <SearchBox updateInfo={updateInfo} loading={loading} />

                {loading ? (
                    <div className="app-loading">
                        <div className="animate-spin">🌪️</div>
                        <p>Fetching weather data...</p>
                    </div>
                ) : (
                    <InfoBox info={weatherInfo} />
                )}
            </div>
        </div>
    );
}
