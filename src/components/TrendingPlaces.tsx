import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, TrendingUp, Star } from "lucide-react";

interface TrendingPlace {
  id: string;
  name: string;
  country: string;
  description: string;
  imageUrl: string;
  rating: number;
  popularActivities: string[];
  bestTime: string;
}

const trendingPlaces: TrendingPlace[] = [
  {
    id: "1",
    name: "Santorini",
    country: "Greece",
    description: "White-washed buildings overlooking the azure Aegean Sea",
    imageUrl: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80",
    rating: 4.9,
    popularActivities: ["Sunset Views", "Wine Tasting", "Beach Hopping"],
    bestTime: "Apr-Oct",
  },
  {
    id: "2",
    name: "Bali",
    country: "Indonesia",
    description: "Tropical paradise with temples, beaches, and lush rice terraces",
    imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    rating: 4.8,
    popularActivities: ["Temple Tours", "Surfing", "Yoga Retreats"],
    bestTime: "Apr-Sep",
  },
  {
    id: "3",
    name: "Dubai",
    country: "UAE",
    description: "Futuristic skyline meets Arabian heritage and luxury shopping",
    imageUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    rating: 4.7,
    popularActivities: ["Desert Safari", "Burj Khalifa", "Shopping"],
    bestTime: "Nov-Mar",
  },
  {
    id: "4",
    name: "Maldives",
    country: "Maldives",
    description: "Crystal-clear waters and overwater bungalows in paradise",
    imageUrl: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
    rating: 4.9,
    popularActivities: ["Snorkeling", "Diving", "Spa Retreats"],
    bestTime: "Nov-Apr",
  },
  {
    id: "5",
    name: "Paris",
    country: "France",
    description: "The City of Light with iconic landmarks and world-class cuisine",
    imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
    rating: 4.8,
    popularActivities: ["Museums", "Fine Dining", "Architecture"],
    bestTime: "Apr-Jun",
  },
  {
    id: "6",
    name: "Tokyo",
    country: "Japan",
    description: "Modern metropolis blending ancient traditions with cutting-edge tech",
    imageUrl: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
    rating: 4.8,
    popularActivities: ["Temple Visits", "Sushi Tours", "Shopping"],
    bestTime: "Mar-May",
  },
  {
    id: "7",
    name: "New York",
    country: "USA",
    description: "The city that never sleeps with iconic landmarks and diverse culture",
    imageUrl: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
    rating: 4.7,
    popularActivities: ["Broadway Shows", "Museums", "Central Park"],
    bestTime: "Apr-Jun",
  },
  {
    id: "8",
    name: "Iceland",
    country: "Iceland",
    description: "Land of fire and ice with stunning natural wonders",
    imageUrl: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=800&q=80",
    rating: 4.9,
    popularActivities: ["Northern Lights", "Hot Springs", "Glacier Hiking"],
    bestTime: "Jun-Aug",
  },
  {
    id: "9",
    name: "Rome",
    country: "Italy",
    description: "Ancient ruins meet Renaissance art in the Eternal City",
    imageUrl: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80",
    rating: 4.8,
    popularActivities: ["Colosseum", "Vatican", "Italian Cuisine"],
    bestTime: "Apr-Jun",
  },
  {
    id: "10",
    name: "Barcelona",
    country: "Spain",
    description: "Gothic Quarter meets Gaudí's masterpieces by the Mediterranean",
    imageUrl: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&q=80",
    rating: 4.7,
    popularActivities: ["Sagrada Familia", "Beach Clubs", "Tapas Tours"],
    bestTime: "May-Sep",
  },
  {
    id: "11",
    name: "Swiss Alps",
    country: "Switzerland",
    description: "Majestic mountains, pristine lakes, and charming villages",
    imageUrl: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80",
    rating: 4.9,
    popularActivities: ["Skiing", "Hiking", "Scenic Trains"],
    bestTime: "Dec-Mar",
  },
  {
    id: "12",
    name: "Thailand",
    country: "Thailand",
    description: "Golden temples, tropical beaches, and vibrant street life",
    imageUrl: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80",
    rating: 4.8,
    popularActivities: ["Island Hopping", "Thai Massage", "Night Markets"],
    bestTime: "Nov-Feb",
  },
  {
    id: "13",
    name: "Morocco",
    country: "Morocco",
    description: "Exotic souks, desert dunes, and colorful medinas",
    imageUrl: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=800&q=80",
    rating: 4.6,
    popularActivities: ["Sahara Desert", "Medina Tours", "Moroccan Cuisine"],
    bestTime: "Mar-May",
  },
  {
    id: "14",
    name: "New Zealand",
    country: "New Zealand",
    description: "Breathtaking landscapes from mountains to fjords",
    imageUrl: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=800&q=80",
    rating: 4.9,
    popularActivities: ["Hiking", "Adventure Sports", "Wine Tours"],
    bestTime: "Dec-Feb",
  },
  {
    id: "15",
    name: "Peru",
    country: "Peru",
    description: "Ancient Incan heritage meets Amazon rainforest adventures",
    imageUrl: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&q=80",
    rating: 4.8,
    popularActivities: ["Machu Picchu", "Amazon Tours", "Peruvian Cuisine"],
    bestTime: "May-Sep",
  },
];

export const TrendingPlaces = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <Card className="shadow-soft border-border/50 animate-fade-in">
      <CardContent className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-1.5 rounded-lg bg-primary/10">
            <TrendingUp className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">
              Trending Destinations
            </h2>
            <p className="text-muted-foreground text-xs">
              Popular places to visit
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {trendingPlaces.map((place) => (
            <div
              key={place.id}
              className="group relative overflow-hidden rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-md cursor-pointer"
              onMouseEnter={() => setHoveredId(place.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative h-32 overflow-hidden">
                <img
                  src={place.imageUrl}
                  alt={place.name}
                  className={`w-full h-full object-cover transition-transform duration-500 ${
                    hoveredId === place.id ? "scale-110" : "scale-100"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                
                <div className="absolute top-2 right-2">
                  <Badge className="bg-white/95 text-foreground hover:bg-white text-xs">
                    <Star className="w-2.5 h-2.5 mr-0.5 fill-yellow-400 text-yellow-400" />
                    {place.rating}
                  </Badge>
                </div>

                <div className="absolute bottom-2 left-2 right-2">
                  <h3 className="text-base font-bold text-white mb-0.5">
                    {place.name}
                  </h3>
                  <div className="flex items-center gap-1 text-white/90 text-xs">
                    <MapPin className="w-2.5 h-2.5" />
                    <span>{place.country}</span>
                  </div>
                </div>
              </div>

              <div className="p-3 space-y-2">
                <div className="flex flex-wrap gap-1">
                  {place.popularActivities.slice(0, 2).map((activity, idx) => (
                    <Badge
                      key={idx}
                      variant="secondary"
                      className="text-[10px] px-1.5 py-0 bg-secondary/50 hover:bg-secondary"
                    >
                      {activity}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1.5 border-t border-border/30">
                  <span className="text-[10px] text-muted-foreground">
                    Best: <span className="font-medium text-foreground">{place.bestTime}</span>
                  </span>
                  <span
                    className={`text-[10px] font-medium text-primary transition-all ${
                      hoveredId === place.id ? "translate-x-1" : ""
                    }`}
                  >
                    Explore →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
