import React, { useState, useEffect } from 'react';
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  CloudLightning, 
  Wind, 
  Eye, 
  Thermometer,
  Droplets,
  MapPin,
  RefreshCw
} from 'lucide-react';

interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  description: string;
  humidity: number;
  windSpeed: number;
  visibility: number;
  pressure: number;
  icon: string;
}

const WeatherComponent: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Demo weather data - in a real app, you'd use a weather API
  const getDemoWeatherData = (): WeatherData => {
    const conditions = [
      { condition: 'Clear', description: 'Clear sky', icon: 'sun', temp: 24 },
      { condition: 'Clouds', description: 'Partly cloudy', icon: 'cloud', temp: 20 },
      { condition: 'Rain', description: 'Light rain', icon: 'rain', temp: 18 },
      { condition: 'Snow', description: 'Light snow', icon: 'snow', temp: -2 }
    ];
    
    const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
    
    return {
      location: 'Current Location',
      temperature: randomCondition.temp + Math.floor(Math.random() * 10) - 5,
      condition: randomCondition.condition,
      description: randomCondition.description,
      humidity: 45 + Math.floor(Math.random() * 40),
      windSpeed: 5 + Math.floor(Math.random() * 15),
      visibility: 8 + Math.floor(Math.random() * 7),
      pressure: 1010 + Math.floor(Math.random() * 30),
      icon: randomCondition.icon
    };
  };

  const fetchWeather = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In a real app, you'd make an actual API call here
      // Example: const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=London&appid=${API_KEY}&units=metric`);
      
      const demoData = getDemoWeatherData();
      setWeather(demoData);
      setLastUpdated(new Date());
    } catch (err) {
      setError('Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  const getWeatherIcon = (iconType: string) => {
    const iconProps = { className: "w-16 h-16 text-white" };
    
    switch (iconType) {
      case 'sun':
        return <Sun {...iconProps} />;
      case 'cloud':
        return <Cloud {...iconProps} />;
      case 'rain':
        return <CloudRain {...iconProps} />;
      case 'snow':
        return <CloudSnow {...iconProps} />;
      case 'thunder':
        return <CloudLightning {...iconProps} />;
      default:
        return <Sun {...iconProps} />;
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="text-center space-y-4">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8">
          <div className="animate-spin w-16 h-16 border-4 border-white/20 border-t-white rounded-full mx-auto mb-4"></div>
          <div className="text-white text-lg">Loading weather...</div>
          <div className="text-white/60 text-sm mt-2">Getting your location</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center space-y-4">
        <div className="bg-red-500/20 backdrop-blur-md border border-red-400/30 rounded-2xl p-8">
          <div className="text-red-100 text-lg mb-4">⚠️ Weather Unavailable</div>
          <div className="text-red-200/80 text-sm mb-4">{error}</div>
          <button
            onClick={fetchWeather}
            className="px-6 py-3 bg-red-500/30 hover:bg-red-500/40 text-red-100 rounded-lg transition-all active:scale-95"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Main Weather Display */}
      <div className="text-center">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
          {/* Location */}
          <div className="flex items-center justify-center space-x-2 mb-4">
            <MapPin className="w-4 h-4 text-white/70" />
            <span className="text-white/90 text-sm">{weather?.location}</span>
          </div>

          {/* Weather Icon and Temperature */}
          <div className="flex items-center justify-center space-x-6 mb-4">
            <div className="flex-shrink-0">
              {weather && getWeatherIcon(weather.icon)}
            </div>
            <div className="text-left">
              <div className="text-5xl sm:text-6xl font-bold text-white mb-2">
                {weather?.temperature}°
              </div>
              <div className="text-white/80 text-lg capitalize">
                {weather?.description}
              </div>
            </div>
          </div>

          {/* Last Updated */}
          {lastUpdated && (
            <div className="text-white/60 text-xs">
              Updated {formatTime(lastUpdated)}
            </div>
          )}
        </div>
      </div>

      {/* Weather Details */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <Droplets className="w-6 h-6 text-blue-300" />
            <div>
              <div className="text-white/70 text-sm">Humidity</div>
              <div className="text-white text-lg font-semibold">{weather?.humidity}%</div>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <Wind className="w-6 h-6 text-green-300" />
            <div>
              <div className="text-white/70 text-sm">Wind Speed</div>
              <div className="text-white text-lg font-semibold">{weather?.windSpeed} km/h</div>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <Eye className="w-6 h-6 text-purple-300" />
            <div>
              <div className="text-white/70 text-sm">Visibility</div>
              <div className="text-white text-lg font-semibold">{weather?.visibility} km</div>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <Thermometer className="w-6 h-6 text-red-300" />
            <div>
              <div className="text-white/70 text-sm">Pressure</div>
              <div className="text-white text-lg font-semibold">{weather?.pressure} hPa</div>
            </div>
          </div>
        </div>
      </div>

      {/* Refresh Button */}
      <button
        onClick={fetchWeather}
        className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 flex items-center justify-center space-x-2 text-white hover:bg-white/20 transition-all duration-200 active:scale-95"
      >
        <RefreshCw className="w-5 h-5" />
        <span>Refresh Weather</span>
      </button>

      {/* Weather Tips */}
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4">
        <div className="text-white/80 text-sm text-center">
          💡 <strong>Weather Tip:</strong> {getWeatherTip(weather?.condition || '')}
        </div>
      </div>
    </div>
  );
};

const getWeatherTip = (condition: string): string => {
  const tips = {
    Clear: "Perfect day for outdoor activities! Don't forget sunscreen.",
    Clouds: "Great weather for a walk. Light jacket recommended.",
    Rain: "Don't forget your umbrella! Stay dry and warm.",
    Snow: "Drive carefully and dress warmly. Hot cocoa weather!",
    Thunder: "Stay indoors if possible. Avoid outdoor activities."
  };
  
  return tips[condition as keyof typeof tips] || "Have a great day!";
};

export default WeatherComponent;