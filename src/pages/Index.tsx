import { useState } from "react";
import { TripPlanner } from "@/components/TripPlanner";
import { TripsList } from "@/components/TripsList";
import { TripDetails } from "@/components/TripDetails";
import { Header } from "@/components/Header";
import { EmergencyCall } from "@/components/EmergencyCall";
import { TrendingPlaces } from "@/components/TrendingPlaces";
import { Plane } from "lucide-react";

export interface Hotel {
  name: string;
  pricePerNight: number;
  rating: number;
  amenities: string[];
  imageUrl?: string;
}

export interface Restaurant {
  name: string;
  cuisine: string;
  pricePerPerson: number;
  rating: number;
  imageUrl?: string;
}

export interface Activity {
  name: string;
  description: string;
  price: number;
  duration: string;
  imageUrl?: string;
}

export interface DayPlan {
  day: number;
  date: string;
  morning: Activity;
  lunch: Restaurant;
  afternoon: Activity;
  dinner: Restaurant;
  evening: Activity;
  transport: number;
  dayTotal: number;
}

export interface Trip {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  adults: number;
  children: number;
  preferences: string;
  itinerary: string; // Keep for backward compatibility
  structuredItinerary?: {
    hotel: Hotel;
    days: DayPlan[];
    totalCost: number;
    budgetBreakdown: {
      accommodation: number;
      meals: number;
      activities: number;
      transport: number;
    };
  };
  createdAt: string;
}

const Index = () => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

  const handleAddTrip = (trip: Trip) => {
    setTrips((prev) => [trip, ...prev]);
    setSelectedTrip(trip);
  };

  const handleDeleteTrip = (id: string) => {
    setTrips((prev) => prev.filter((t) => t.id !== id));
    if (selectedTrip?.id === id) {
      setSelectedTrip(null);
    }
  };

  const handleSelectTrip = (trip: Trip) => {
    setSelectedTrip(trip);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Trip Planner */}
          <div className="lg:col-span-4 space-y-6">
            <TripPlanner onAddTrip={handleAddTrip} tripCount={trips.length} />
            <EmergencyCall />
            <TripsList
              trips={trips}
              selectedTrip={selectedTrip}
              onSelectTrip={handleSelectTrip}
              onDeleteTrip={handleDeleteTrip}
            />
            <TrendingPlaces />
          </div>

          {/* Main Content - Trip Details */}
          <div className="lg:col-span-8">
            {selectedTrip ? (
              <TripDetails trip={selectedTrip} />
            ) : (
              <div className="bg-card rounded-2xl border border-border p-12 md:p-20 text-center shadow-soft min-h-[500px] flex flex-col items-center justify-center">
                <div className="mb-6">
                  <Plane className="w-20 h-20 md:w-24 md:h-24 text-primary/20 mx-auto" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                  Start Your Journey
                </h3>
                <p className="text-muted-foreground text-base md:text-lg max-w-md">
                  Create your first trip plan to see detailed itinerary, weather forecast, and destination photos
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
