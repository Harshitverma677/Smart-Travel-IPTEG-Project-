import { Trip } from "@/pages/Index";
import { HotelCard } from "./HotelCard";
import { RestaurantCard } from "./RestaurantCard";
import { ActivityCard } from "./ActivityCard";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Calendar, IndianRupee } from "lucide-react";

interface StructuredItineraryProps {
  trip: Trip;
}

export const StructuredItinerary = ({ trip }: StructuredItineraryProps) => {
  if (!trip.structuredItinerary) {
    return (
      <div className="bg-muted/30 rounded-xl p-4 md:p-6">
        <pre className="whitespace-pre-wrap font-sans text-sm md:text-base leading-relaxed text-foreground">
          {trip.itinerary}
        </pre>
      </div>
    );
  }

  const { hotel, days, totalCost, budgetBreakdown } = trip.structuredItinerary;
  const totalTravelers = trip.adults + trip.children;
  const nights = days.length - 1;

  return (
    <div className="space-y-8">
      {/* Header with budget info */}
      <Card className="bg-gradient-hero text-white border-0 shadow-glow">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-2 opacity-90">Trip Overview</h3>
              <div className="space-y-1 text-sm">
                <p>👥 {trip.adults} adult{trip.adults > 1 ? 's' : ''}{trip.children > 0 ? `, ${trip.children} child${trip.children > 1 ? 'ren' : ''}` : ''}</p>
                <p>📅 {days.length} day{days.length > 1 ? 's' : ''}, {nights} night{nights !== 1 ? 's' : ''}</p>
                <p>🎯 {trip.preferences}</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2 opacity-90">Budget Breakdown</h3>
              <div className="space-y-1 text-sm">
                <p>🏨 Accommodation: ₹{budgetBreakdown.accommodation.toLocaleString()}</p>
                <p>🍽️ Meals: ₹{budgetBreakdown.meals.toLocaleString()}</p>
                <p>🎯 Activities: ₹{budgetBreakdown.activities.toLocaleString()}</p>
                <p>🚗 Transport: ₹{budgetBreakdown.transport.toLocaleString()}</p>
              </div>
              <Separator className="my-3 bg-white/20" />
              <p className="text-xl font-bold flex items-center gap-2">
                <IndianRupee className="w-5 h-5" />
                Total: ₹{totalCost.toLocaleString()}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Hotel Section */}
      <div>
        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          🏨 <span>Accommodation</span>
        </h3>
        <HotelCard hotel={hotel} nights={nights} destination={trip.destination} />
      </div>

      {/* Daily Itinerary */}
      <div>
        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          📅 <span>Daily Itinerary</span>
        </h3>
        <div className="space-y-8">
          {days.map((dayPlan) => (
            <Card key={dayPlan.day} className="border-2 border-border/50 shadow-soft overflow-hidden">
              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-4 border-b border-border/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-hero flex items-center justify-center text-white font-bold text-lg shadow-glow">
                      {dayPlan.day}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold">Day {dayPlan.day}</h4>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {dayPlan.date}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Day Total</p>
                    <p className="text-xl font-bold text-primary">₹{dayPlan.dayTotal.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <CardContent className="p-6 space-y-6">
                {/* Morning */}
                <div>
                  <ActivityCard 
                    activity={dayPlan.morning} 
                    timeOfDay="🌅 Morning" 
                    travelers={totalTravelers}
                  />
                </div>

                {/* Lunch */}
                {dayPlan.lunch.pricePerPerson > 0 && (
                  <div>
                    <RestaurantCard 
                      restaurant={dayPlan.lunch}
                      mealType="🍽️ Lunch"
                      travelers={totalTravelers}
                      destination={trip.destination}
                    />
                  </div>
                )}

                {/* Afternoon */}
                <div>
                  <ActivityCard 
                    activity={dayPlan.afternoon} 
                    timeOfDay="⛱️ Afternoon" 
                    travelers={totalTravelers}
                  />
                </div>

                {/* Dinner */}
                {dayPlan.dinner.pricePerPerson > 0 && (
                  <div>
                    <RestaurantCard 
                      restaurant={dayPlan.dinner}
                      mealType="🍽️ Dinner"
                      travelers={totalTravelers}
                      destination={trip.destination}
                    />
                  </div>
                )}

                {/* Evening */}
                <div>
                  <ActivityCard 
                    activity={dayPlan.evening} 
                    timeOfDay="🌙 Evening" 
                    travelers={totalTravelers}
                  />
                </div>

                {/* Transport note */}
                <Card className="bg-muted/50 border-border/30">
                  <CardContent className="p-3 flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">🚗 Local Transport</span>
                    <span className="text-sm font-semibold">₹{dayPlan.transport.toLocaleString()}</span>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Travel Tips */}
      <Card className="bg-gradient-warm text-white border-0 shadow-warm">
        <CardContent className="p-6">
          <h3 className="text-xl font-bold mb-4">💡 Travel Tips</h3>
          <ul className="space-y-2 text-sm">
            <li>✓ Book accommodations early for better rates</li>
            <li>✓ Check local weather forecast before departure</li>
            <li>✓ Keep emergency contacts handy</li>
            <li>✓ Carry necessary medications</li>
            <li>✓ Consider travel insurance for peace of mind</li>
            {trip.children > 0 && (
              <>
                <li>✓ Pack child-friendly snacks and entertainment</li>
                <li>✓ Bring games and activities for kids</li>
              </>
            )}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};
