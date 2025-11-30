import { Card, CardContent } from "@/components/ui/card";
import { UtensilsCrossed, Star, Clock } from "lucide-react";
import { Restaurant } from "@/pages/Index";
import { useEffect, useState } from "react";

interface RestaurantCardProps {
  restaurant: Restaurant;
  mealType: string;
  travelers: number;
  destination: string;
}

export const RestaurantCard = ({ restaurant, mealType, travelers, destination }: RestaurantCardProps) => {
  const [imageUrl, setImageUrl] = useState<string>(restaurant.imageUrl || "");
  const [loading, setLoading] = useState(!restaurant.imageUrl);

  useEffect(() => {
    if (!restaurant.imageUrl) {
      fetchRestaurantImage();
    }
  }, [restaurant.name, restaurant.cuisine]);

  const fetchRestaurantImage = async () => {
    const UNSPLASH_ACCESS_KEY = "1y-4TUTjQqTNRRQRfDNY7kpjAy7VsewASo7XZAxXWtY";
    try {
      const response = await fetch(
        `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
          `${restaurant.cuisine} food restaurant`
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
      console.error("Error fetching restaurant image:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="overflow-hidden border-border/50 shadow-soft">
      <div className="aspect-[16/10] relative overflow-hidden bg-muted">
        {loading ? (
          <div className="w-full h-full flex items-center justify-center">
            <div className="animate-pulse bg-muted-foreground/20 w-full h-full" />
          </div>
        ) : (
          <img
            src={imageUrl || "/placeholder.svg"}
            alt={restaurant.name}
            className="w-full h-full object-cover hover-scale"
          />
        )}
        <div className="absolute top-2 left-2 bg-background/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold">
          {mealType}
        </div>
      </div>
      <CardContent className="p-3">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <UtensilsCrossed className="w-4 h-4 text-primary" />
            <h4 className="font-semibold">{restaurant.name}</h4>
          </div>
          <div className="flex items-center gap-1 bg-gradient-warm px-2 py-0.5 rounded-full">
            <Star className="w-3 h-3 fill-white text-white" />
            <span className="text-xs font-semibold text-white">{restaurant.rating}</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mb-2">{restaurant.cuisine}</p>
        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <div>
            <p className="text-xs text-muted-foreground">Per person</p>
            <p className="text-sm font-bold text-primary">₹{restaurant.pricePerPerson.toLocaleString()}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">{travelers} people</p>
            <p className="text-sm font-semibold">
              ₹{(restaurant.pricePerPerson * travelers).toLocaleString()}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
