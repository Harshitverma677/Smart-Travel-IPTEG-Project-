import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Cloud, CloudRain, Sun, Wind, Droplets, Eye } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface WeatherForecastProps {
  destination: string;
  startDate: string;
}

interface WeatherData {
  date: string;
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  visibility: number;
}

export const WeatherForecast = ({ destination, startDate }: WeatherForecastProps) => {
  const [weather, setWeather] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate weather data generation
    setTimeout(() => {
      const days = 5;
      const weatherData: WeatherData[] = [];
      const conditions = ["Sunny", "Partly Cloudy", "Cloudy", "Light Rain", "Clear"];
      
      for (let i = 0; i < days; i++) {
        const date = new Date(startDate);
        date.setDate(date.getDate() + i);
        
        weatherData.push({
          date: date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
          temp: Math.floor(Math.random() * 15) + 20,
          condition: conditions[Math.floor(Math.random() * conditions.length)],
          humidity: Math.floor(Math.random() * 40) + 40,
          windSpeed: Math.floor(Math.random() * 20) + 5,
          visibility: Math.floor(Math.random() * 5) + 5,
        });
      }
      
      setWeather(weatherData);
      setLoading(false);
    }, 1000);
  }, [destination, startDate]);

  const getWeatherIcon = (condition: string) => {
    if (condition.includes("Rain")) return <CloudRain className="w-8 h-8 text-blue-500" />;
    if (condition.includes("Cloud")) return <Cloud className="w-8 h-8 text-gray-500" />;
    return <Sun className="w-8 h-8 text-yellow-500" />;
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="text-center mb-6">
          <Skeleton className="h-8 w-64 mx-auto mb-2" />
          <Skeleton className="h-4 w-48 mx-auto" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-48 w-full rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-foreground mb-2">
          {destination} Weather Forecast
        </h3>
        <p className="text-sm text-muted-foreground">5-day weather outlook for your trip</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {weather.map((day, index) => (
          <Card
            key={index}
            className="p-4 bg-gradient-to-br from-background to-muted/20 border-border/50 hover:shadow-soft transition-shadow"
          >
            <div className="text-center">
              <p className="font-semibold text-sm text-foreground mb-3">{day.date}</p>
              <div className="flex justify-center mb-3">{getWeatherIcon(day.condition)}</div>
              <p className="text-3xl font-bold text-primary mb-2">{day.temp}°C</p>
              <p className="text-xs text-muted-foreground mb-4">{day.condition}</p>
              
              <div className="space-y-2 pt-3 border-t border-border/50">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Droplets className="w-3 h-3" />
                    <span>Humidity</span>
                  </div>
                  <span className="font-medium">{day.humidity}%</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Wind className="w-3 h-3" />
                    <span>Wind</span>
                  </div>
                  <span className="font-medium">{day.windSpeed} km/h</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Eye className="w-3 h-3" />
                    <span>Visibility</span>
                  </div>
                  <span className="font-medium">{day.visibility} km</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
