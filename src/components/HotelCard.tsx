import { Card, CardContent } from "@/components/ui/card";
import { Hotel as HotelIcon, Star, Wifi, Coffee, Waves } from "lucide-react";
import { Hotel } from "@/pages/Index";
import { useEffect, useState } from "react";

interface HotelCardProps {
  hotel: Hotel;
  nights: number;
  destination: string;
}

export const HotelCard = ({ hotel, nights, destination }: HotelCardProps) => {
  const [imageUrl, setImageUrl] = useState<string>(hotel.imageUrl || "");
  const [loading, setLoading] = useState(!hotel.imageUrl);

  useEffect(() => {
    if (!hotel.imageUrl) {
      fetchHotelImage();
    }
  }, [hotel.name, destination]);

  const fetchHotelImage = async () => {
    const UNSPLASH_ACCESS_KEY = "1y-4TUTjQqTNRRQRfDNY7kpjAy7VsewASo7XZAxXWtY";
    try {
      const response = await fetch(
        `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
          `luxury hotel ${destination}`
        )}&per_page=1&orientation=landscape`,
        {
          headers: {
            Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
          },
        }
      );
      const data = await response.json();
      if (data.results && data.results.length > 0) {
        setImageUrl(data.results[0].urls.regular);
      }
    } catch (error) {
      console.error("Error fetching hotel image:", error);
    } finally {
      setLoading(false);
    }
  };

  const amenityIcons: Record<string, any> = {
    WiFi: Wifi,
    Pool: Waves,
    Breakfast: Coffee,
  };

  return (
    <Card className="overflow-hidden border-border/50 shadow-soft">
      <div className="aspect-video relative overflow-hidden bg-muted">
        {loading ? (
          <div className="w-full h-full flex items-center justify-center">
            <div className="animate-pulse bg-muted-foreground/20 w-full h-full" />
          </div>
        ) : (
          <img
            src={imageUrl || "/placeholder.svg"}
            alt={hotel.name}
            className="w-full h-full object-cover hover-scale"
          />
        )}
      </div>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <HotelIcon className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-lg">{hotel.name}</h3>
          </div>
          <div className="flex items-center gap-1 bg-gradient-hero px-2 py-1 rounded-full">
            <Star className="w-3 h-3 fill-white text-white" />
            <span className="text-sm font-semibold text-white">{hotel.rating}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          {hotel.amenities.map((amenity) => {
            const Icon = amenityIcons[amenity] || Coffee;
            return (
              <div
                key={amenity}
                className="flex items-center gap-1 bg-muted px-2 py-1 rounded-full text-xs"
              >
                <Icon className="w-3 h-3 text-muted-foreground" />
                <span>{amenity}</span>
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-border/50">
          <div>
            <p className="text-sm text-muted-foreground">Per night</p>
            <p className="text-xl font-bold text-primary">₹{hotel.pricePerNight.toLocaleString()}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">{nights} nights</p>
            <p className="text-lg font-semibold">
              ₹{(hotel.pricePerNight * nights).toLocaleString()}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
