import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Calendar, Users, Sparkles } from "lucide-react";
import { Trip } from "@/pages/Index";

interface TripPlannerProps {
  onAddTrip: (trip: Trip) => void;
  tripCount: number;
}

export const TripPlanner = ({ onAddTrip, tripCount }: TripPlannerProps) => {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState({
    destination: "",
    startDate: "",
    endDate: "",
    adults: 2,
    children: 0,
    preferences: "family-friendly",
  });

  const generateStructuredItinerary = (data: typeof formData) => {
    const days = Math.ceil(
      (new Date(data.endDate).getTime() - new Date(data.startDate).getTime()) / (1000 * 60 * 60 * 24)
    );
    const totalTravelers = data.adults + data.children;
    
    const hotelPerNight = 5000 + (totalTravelers * 1200);
    const mealsPerDay = 3000 + (totalTravelers * 800);
    const attractionsPerDay = 2000 + (totalTravelers * 500);
    const transportPerDay = 800;

    // Location-specific hotels
    const locationHotels: Record<string, any[]> = {
      "bali": [
        { name: "The Mulia Resort Bali", rating: 4.9, amenities: ["WiFi", "Pool", "Beach Access", "Spa"] },
        { name: "Alila Ubud", rating: 4.8, amenities: ["WiFi", "Pool", "Breakfast", "Infinity Pool"] },
        { name: "Four Seasons Jimbaran Bay", rating: 4.9, amenities: ["WiFi", "Private Pool", "Beach", "Breakfast"] },
      ],
      "paris": [
        { name: "Le Meurice", rating: 4.9, amenities: ["WiFi", "Restaurant", "Breakfast", "Spa"] },
        { name: "Hotel Plaza Athénée", rating: 4.8, amenities: ["WiFi", "Fine Dining", "Breakfast"] },
        { name: "Shangri-La Paris", rating: 4.9, amenities: ["WiFi", "Eiffel View", "Breakfast", "Pool"] },
      ],
      "tokyo": [
        { name: "The Peninsula Tokyo", rating: 4.9, amenities: ["WiFi", "Pool", "Breakfast", "Spa"] },
        { name: "Park Hyatt Tokyo", rating: 4.8, amenities: ["WiFi", "Pool", "Breakfast", "City View"] },
        { name: "Aman Tokyo", rating: 4.9, amenities: ["WiFi", "Onsen", "Breakfast", "Luxury Spa"] },
      ],
      "dubai": [
        { name: "Burj Al Arab", rating: 5.0, amenities: ["WiFi", "Private Beach", "Pool", "Butler Service"] },
        { name: "Atlantis The Palm", rating: 4.8, amenities: ["WiFi", "Waterpark", "Aquarium", "Breakfast"] },
        { name: "Armani Hotel Dubai", rating: 4.9, amenities: ["WiFi", "Pool", "Breakfast", "Burj View"] },
      ],
      "goa": [
        { name: "Taj Exotica Resort", rating: 4.8, amenities: ["WiFi", "Beach Access", "Pool", "Breakfast"] },
        { name: "The Leela Goa", rating: 4.7, amenities: ["WiFi", "Golf Course", "Pool", "Spa"] },
        { name: "Grand Hyatt Goa", rating: 4.6, amenities: ["WiFi", "Beach", "Pool", "Breakfast"] },
      ],
      "maldives": [
        { name: "Soneva Fushi", rating: 5.0, amenities: ["WiFi", "Private Villa", "Beach", "Observatory"] },
        { name: "Conrad Maldives", rating: 4.9, amenities: ["WiFi", "Water Villa", "Spa", "Breakfast"] },
        { name: "St. Regis Maldives", rating: 4.9, amenities: ["WiFi", "Overwater Villa", "Pool", "Butler"] },
      ],
    };

    const destinationKey = data.destination.toLowerCase();
    const hotels = locationHotels[destinationKey] || [
      { name: "The Grand Heritage Hotel", rating: 4.8, amenities: ["WiFi", "Pool", "Breakfast"] },
      { name: "Comfort Plaza Inn", rating: 4.5, amenities: ["WiFi", "Breakfast"] },
      { name: "Luxury Resort & Spa", rating: 4.9, amenities: ["WiFi", "Pool", "Breakfast"] },
    ];
    
    const selectedHotel = hotels[Math.floor(Math.random() * hotels.length)];
    const hotel = {
      ...selectedHotel,
      pricePerNight: hotelPerNight,
    };

    // Location-specific restaurants
    const locationRestaurants: Record<string, Record<string, any[]>> = {
      "bali": {
        "family-friendly": [
          { name: "Warung Biah Biah", cuisine: "Balinese & International", rating: 4.7 },
          { name: "Made's Warung", cuisine: "Indonesian", rating: 4.6 },
          { name: "Bebek Bengil", cuisine: "Indonesian Crispy Duck", rating: 4.8 },
        ],
        "beach": [
          { name: "Jimbaran Bay Seafood", cuisine: "Fresh Seafood", rating: 4.9 },
          { name: "Ku De Ta", cuisine: "Beach Club Dining", rating: 4.7 },
          { name: "La Lucciola", cuisine: "Italian Beachfront", rating: 4.6 },
        ],
      },
      "paris": {
        "culture": [
          { name: "Le Jules Verne", cuisine: "French Fine Dining", rating: 4.9 },
          { name: "L'Atelier de Joël Robuchon", cuisine: "Contemporary French", rating: 4.8 },
          { name: "Septime", cuisine: "Modern French", rating: 4.7 },
        ],
        "family-friendly": [
          { name: "Café de Flore", cuisine: "French Bistro", rating: 4.6 },
          { name: "Chez Gladines", cuisine: "Basque Cuisine", rating: 4.5 },
          { name: "L'As du Fallafel", cuisine: "Middle Eastern", rating: 4.7 },
        ],
      },
      "tokyo": {
        "culture": [
          { name: "Sukiyabashi Jiro", cuisine: "Sushi", rating: 4.9 },
          { name: "Narisawa", cuisine: "Innovative Japanese", rating: 4.8 },
          { name: "Ishikawa", cuisine: "Kaiseki", rating: 4.9 },
        ],
        "family-friendly": [
          { name: "Ichiran Ramen", cuisine: "Ramen", rating: 4.7 },
          { name: "Genki Sushi", cuisine: "Conveyor Belt Sushi", rating: 4.5 },
          { name: "Gonpachi", cuisine: "Izakaya Style", rating: 4.6 },
        ],
      },
      "dubai": {
        "adventure": [
          { name: "Pierchic", cuisine: "Seafood Fine Dining", rating: 4.9 },
          { name: "Zuma Dubai", cuisine: "Contemporary Japanese", rating: 4.8 },
          { name: "Al Mahara", cuisine: "Seafood in Aquarium", rating: 4.9 },
        ],
        "beach": [
          { name: "101 Dining Lounge", cuisine: "Mediterranean Beachfront", rating: 4.7 },
          { name: "Pai Thai", cuisine: "Thai Waterfront", rating: 4.6 },
          { name: "The Beach Bar & Grill", cuisine: "International Beachside", rating: 4.5 },
        ],
      },
      "goa": {
        "beach": [
          { name: "Thalassa", cuisine: "Greek Seafood", rating: 4.8 },
          { name: "Britto's", cuisine: "Goan Seafood", rating: 4.6 },
          { name: "Curlies Beach Shack", cuisine: "Beach Cafe", rating: 4.5 },
        ],
        "relaxing": [
          { name: "Bomra's", cuisine: "Burmese Fine Dining", rating: 4.7 },
          { name: "Villa Blanche Bistro", cuisine: "European", rating: 4.6 },
          { name: "Fisherman's Wharf", cuisine: "Goan Coastal", rating: 4.7 },
        ],
      },
      "maldives": {
        "beach": [
          { name: "Ithaa Undersea Restaurant", cuisine: "Contemporary Underwater", rating: 5.0 },
          { name: "Sea.Fire.Salt.Sky", cuisine: "International Fine Dining", rating: 4.9 },
          { name: "The Lighthouse", cuisine: "Seafood & Grill", rating: 4.8 },
        ],
        "relaxing": [
          { name: "Sunset Grill", cuisine: "Beach BBQ", rating: 4.7 },
          { name: "Aqua", cuisine: "Mediterranean", rating: 4.8 },
          { name: "Origami", cuisine: "Japanese Fusion", rating: 4.7 },
        ],
      },
    };

    const restaurantsByPreference: Record<string, any[]> = {
      "family-friendly": [
        { name: "Family Garden Restaurant", cuisine: "Multi-cuisine", rating: 4.6 },
        { name: "Kids Paradise Cafe", cuisine: "American & Italian", rating: 4.5 },
        { name: "The Happy Kitchen", cuisine: "Continental", rating: 4.7 },
      ],
      "adventure": [
        { name: "Mountain View Bistro", cuisine: "Local & Grilled", rating: 4.7 },
        { name: "Adventure Cafe", cuisine: "International", rating: 4.5 },
        { name: "Trek & Taste", cuisine: "Fusion", rating: 4.6 },
      ],
      "relaxing": [
        { name: "Zen Garden Restaurant", cuisine: "Japanese & Thai", rating: 4.8 },
        { name: "Peaceful Palate", cuisine: "Mediterranean", rating: 4.7 },
        { name: "Serenity Dining", cuisine: "Organic & Healthy", rating: 4.6 },
      ],
      "culture": [
        { name: "Heritage Kitchen", cuisine: "Traditional", rating: 4.8 },
        { name: "Cultural Flavors", cuisine: "Regional", rating: 4.7 },
        { name: "Royal Feast", cuisine: "Authentic Local", rating: 4.9 },
      ],
      "nature": [
        { name: "Garden Fresh Cafe", cuisine: "Farm-to-Table", rating: 4.7 },
        { name: "Organic Earth", cuisine: "Vegan & Healthy", rating: 4.6 },
        { name: "Nature's Plate", cuisine: "Fresh & Local", rating: 4.8 },
      ],
      "beach": [
        { name: "Seaside Grill", cuisine: "Seafood", rating: 4.8 },
        { name: "Beach Shack Cafe", cuisine: "Coastal", rating: 4.6 },
        { name: "Ocean View Restaurant", cuisine: "Mediterranean & Seafood", rating: 4.9 },
      ],
    };

    const locationSpecificRests = locationRestaurants[destinationKey]?.[data.preferences];
    const restaurants = locationSpecificRests || restaurantsByPreference[data.preferences] || restaurantsByPreference["family-friendly"];

    const activityTemplates: Record<string, any> = {
      "family-friendly": {
        morning: [
          { name: "Theme Park Adventure", description: "Exciting rides and attractions for all ages", duration: "3-4 hours" },
          { name: "Zoo & Wildlife Experience", description: "Educational tour with exotic animals", duration: "2-3 hours" },
          { name: "Children's Interactive Museum", description: "Hands-on learning exhibits", duration: "2 hours" },
        ],
        afternoon: [
          { name: "Family Pool Time", description: "Relaxing swim at hotel pool", duration: "2 hours" },
          { name: "Kids Play Center", description: "Indoor entertainment activities", duration: "2 hours" },
          { name: "Mini Golf & Games", description: "Fun outdoor activities", duration: "1.5 hours" },
        ],
        evening: [
          { name: "Family Theater Show", description: "Live entertainment performance", duration: "1.5 hours" },
          { name: "Evening Movie Night", description: "Latest family-friendly film", duration: "2 hours" },
          { name: "Boardwalk Stroll", description: "Scenic evening walk", duration: "1 hour" },
        ],
      },
      "adventure": {
        morning: [
          { name: "Mountain Trekking", description: "Guided trail with stunning views", duration: "4-5 hours" },
          { name: "Rock Climbing Session", description: "Professional instructors provided", duration: "3 hours" },
          { name: "Cycling Tour", description: "Explore scenic routes", duration: "3-4 hours" },
        ],
        afternoon: [
          { name: "Water Sports Package", description: "Kayaking, jet skiing, and more", duration: "2-3 hours" },
          { name: "Paragliding Experience", description: "Breathtaking aerial views", duration: "1-2 hours" },
          { name: "Zip Line Adventure", description: "Thrilling forest canopy ride", duration: "2 hours" },
        ],
        evening: [
          { name: "Bonfire & Camping", description: "Outdoor camping experience", duration: "3 hours" },
          { name: "Stargazing Session", description: "Telescope and guide provided", duration: "2 hours" },
          { name: "Night Trek", description: "Guided evening nature walk", duration: "2 hours" },
        ],
      },
      "relaxing": {
        morning: [
          { name: "Sunrise Yoga Session", description: "Peaceful beachside meditation", duration: "1.5 hours" },
          { name: "Spa & Massage Treatment", description: "Full body relaxation therapy", duration: "2 hours" },
          { name: "Meditation Workshop", description: "Guided mindfulness practice", duration: "1 hour" },
        ],
        afternoon: [
          { name: "Beach Lounging", description: "Relax with a good book", duration: "2-3 hours" },
          { name: "Pool Relaxation", description: "Peaceful poolside time", duration: "2 hours" },
          { name: "Gentle Nature Walk", description: "Easy scenic stroll", duration: "1 hour" },
        ],
        evening: [
          { name: "Sunset Viewing", description: "Perfect photo opportunity", duration: "1 hour" },
          { name: "Wine Tasting Experience", description: "Sample local wines", duration: "1.5 hours" },
          { name: "Moonlit Beach Walk", description: "Romantic evening stroll", duration: "1 hour" },
        ],
      },
      "culture": {
        morning: [
          { name: "Historical Monument Tour", description: "Guided heritage walk with expert", duration: "3 hours" },
          { name: "Art Gallery Visit", description: "Contemporary and classical art", duration: "2 hours" },
          { name: "Museum Exploration", description: "Local history and culture", duration: "2-3 hours" },
        ],
        afternoon: [
          { name: "Traditional Performance", description: "Cultural dance and music show", duration: "1.5 hours" },
          { name: "Local Market Tour", description: "Experience authentic bazaar", duration: "2 hours" },
          { name: "Photography Walk", description: "Capture architectural beauty", duration: "2 hours" },
        ],
        evening: [
          { name: "Classical Concert", description: "Live traditional music", duration: "2 hours" },
          { name: "Night Market Experience", description: "Local crafts and food", duration: "2 hours" },
          { name: "Heritage Walk", description: "Illuminated historical sites", duration: "1.5 hours" },
        ],
      },
      "nature": {
        morning: [
          { name: "Nature Trail Hike", description: "Discover local flora and fauna", duration: "3 hours" },
          { name: "Bird Watching Tour", description: "Spot exotic species", duration: "2-3 hours" },
          { name: "Botanical Garden Visit", description: "Beautiful plant collections", duration: "2 hours" },
        ],
        afternoon: [
          { name: "Scenic Viewpoint Trek", description: "Panoramic mountain views", duration: "2 hours" },
          { name: "Hiking Expedition", description: "Moderate difficulty trail", duration: "3-4 hours" },
          { name: "Nature Photography", description: "Capture stunning landscapes", duration: "2 hours" },
        ],
        evening: [
          { name: "Sunset Point Visit", description: "Watch the golden hour", duration: "1 hour" },
          { name: "Wildlife Spotting Safari", description: "Evening animal activity", duration: "2 hours" },
          { name: "Nature Camping", description: "Overnight outdoor experience", duration: "3 hours" },
        ],
      },
      "beach": {
        morning: [
          { name: "Beach Morning Walk", description: "Peaceful sunrise stroll", duration: "1 hour" },
          { name: "Snorkeling Adventure", description: "Explore underwater life", duration: "2-3 hours" },
          { name: "Surf Lessons", description: "Professional instructors", duration: "2 hours" },
        ],
        afternoon: [
          { name: "Beach Volleyball & Games", description: "Fun seaside activities", duration: "2 hours" },
          { name: "Boat Ride", description: "Coastal tour by water", duration: "1.5 hours" },
          { name: "Island Hopping Tour", description: "Visit nearby islands", duration: "3-4 hours" },
        ],
        evening: [
          { name: "Beach Sunset", description: "Perfect ending to the day", duration: "1 hour" },
          { name: "Beach Party", description: "Music and entertainment", duration: "2-3 hours" },
          { name: "Bonfire Experience", description: "Beachside gathering", duration: "2 hours" },
        ],
      },
    };

    const activities = activityTemplates[data.preferences] || activityTemplates["family-friendly"];

    let totalCost = hotel.pricePerNight * (days - 1);
    const dayPlans = [];

    for (let day = 1; day <= days; day++) {
      const currentDate = new Date(data.startDate);
      currentDate.setDate(currentDate.getDate() + day - 1);
      const dateStr = currentDate.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });

      if (day === 1 || day === days) {
        const mealPrice = mealsPerDay * 0.35;
        const transport = transportPerDay;
        const dayTotal = mealPrice + transport;
        totalCost += dayTotal;

        const restaurant = restaurants[Math.floor(Math.random() * restaurants.length)];
        
        dayPlans.push({
          day,
          date: dateStr,
          morning: {
            name: day === 1 ? "Arrival & Check-in" : "Final Exploration",
            description: day === 1 ? "Arrive at destination and settle into hotel" : "Last-minute sightseeing and shopping",
            price: 0,
            duration: "2 hours",
          },
          lunch: {
            ...restaurant,
            pricePerPerson: Math.round(mealPrice / totalTravelers),
          },
          afternoon: {
            name: day === 1 ? "Local Area Exploration" : "Hotel Checkout",
            description: day === 1 ? "Discover nearby attractions" : "Prepare for departure",
            price: 0,
            duration: "2 hours",
          },
          dinner: {
            ...restaurant,
            pricePerPerson: 0,
          },
          evening: {
            name: day === 1 ? "Neighborhood Walk" : "Departure",
            description: day === 1 ? "Evening stroll around hotel area" : "Transfer to airport/station",
            price: 0,
            duration: "1 hour",
          },
          transport,
          dayTotal,
        });
      } else {
        const morningAct = activities.morning[Math.floor(Math.random() * activities.morning.length)];
        const afternoonAct = activities.afternoon[Math.floor(Math.random() * activities.afternoon.length)];
        const eveningAct = activities.evening[Math.floor(Math.random() * activities.evening.length)];
        
        const morningActivity = {
          ...morningAct,
          price: attractionsPerDay * 0.4,
        };
        
        const afternoonActivity = {
          ...afternoonAct,
          price: attractionsPerDay * 0.4,
        };
        
        const eveningActivity = {
          ...eveningAct,
          price: attractionsPerDay * 0.2,
        };

        const lunchRestaurant = restaurants[Math.floor(Math.random() * restaurants.length)];
        const dinnerRestaurant = restaurants[Math.floor(Math.random() * restaurants.length)];
        
        const breakfast = mealsPerDay * 0.25;
        const lunchPrice = mealsPerDay * 0.35;
        const dinnerPrice = mealsPerDay * 0.4;
        const transport = transportPerDay;

        const dayTotal = 
          morningActivity.price + 
          breakfast + 
          lunchPrice + 
          afternoonActivity.price + 
          dinnerPrice + 
          eveningActivity.price + 
          transport;
        
        totalCost += dayTotal;

        dayPlans.push({
          day,
          date: dateStr,
          morning: morningActivity,
          lunch: {
            ...lunchRestaurant,
            pricePerPerson: Math.round(lunchPrice / totalTravelers),
          },
          afternoon: afternoonActivity,
          dinner: {
            ...dinnerRestaurant,
            pricePerPerson: Math.round(dinnerPrice / totalTravelers),
          },
          evening: eveningActivity,
          transport,
          dayTotal,
        });
      }
    }

    const budgetBreakdown = {
      accommodation: hotel.pricePerNight * (days - 1),
      meals: mealsPerDay * days,
      activities: totalCost - (hotel.pricePerNight * (days - 1)) - (mealsPerDay * days) - (transportPerDay * days),
      transport: transportPerDay * days,
    };

    return {
      hotel,
      days: dayPlans,
      totalCost,
      budgetBreakdown,
    };
  };

  const generateItinerary = (data: typeof formData): string => {
    const days = Math.ceil(
      (new Date(data.endDate).getTime() - new Date(data.startDate).getTime()) / (1000 * 60 * 60 * 24)
    );
    const totalTravelers = data.adults + data.children;
    
    // Default pricing allocation
    const hotelPerNight = 3000 + (totalTravelers * 500);
    const mealsPerDay = 1500 + (totalTravelers * 300);
    const attractionsPerDay = 1000 + (totalTravelers * 200);
    const transportPerDay = 500;
    
    let totalCost = 0;
    
    let itinerary = `🗺️ ${data.destination.toUpperCase()} ADVENTURE\n`;
    itinerary += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    itinerary += `📅 Duration: ${days} day${days > 1 ? 's' : ''}\n`;
    itinerary += `👥 Travelers: ${data.adults} adult${data.adults > 1 ? 's' : ''}${data.children > 0 ? `, ${data.children} child${data.children > 1 ? 'ren' : ''}` : ''}\n`;
    itinerary += `🎯 Style: ${data.preferences}\n\n`;

    const activities: Record<string, { activity: string; price: number }[][]> = {
      "family-friendly": [
        [
          { activity: "🎡 Visit theme park", price: 800 * totalTravelers },
          { activity: "🦁 Zoo or aquarium", price: 500 * totalTravelers },
          { activity: "🎨 Children's museum", price: 400 * totalTravelers },
        ],
        [
          { activity: "🍕 Family restaurant", price: 400 * totalTravelers },
          { activity: "🥪 Casual dining", price: 350 * totalTravelers },
          { activity: "🍦 Ice cream parlor", price: 200 * totalTravelers },
        ],
        [
          { activity: "🏊 Swimming pool", price: 300 * totalTravelers },
          { activity: "⚽ Kids' play area", price: 250 * totalTravelers },
          { activity: "🎮 Family entertainment center", price: 500 * totalTravelers },
        ],
        [
          { activity: "🎭 Family show", price: 600 * totalTravelers },
          { activity: "🎬 Movie night", price: 400 * totalTravelers },
          { activity: "🍿 Evening entertainment", price: 350 * totalTravelers },
        ],
      ],
      "adventure": [
        [
          { activity: "🏔️ Mountain trekking", price: 1200 * totalTravelers },
          { activity: "🚴 Cycling tour", price: 800 * totalTravelers },
          { activity: "🧗 Rock climbing", price: 1500 * totalTravelers },
        ],
        [
          { activity: "🥘 Local street food", price: 250 * totalTravelers },
          { activity: "🌮 Adventure cafe", price: 400 * totalTravelers },
          { activity: "🍛 Energy-packed meal", price: 450 * totalTravelers },
        ],
        [
          { activity: "🛶 Water sports", price: 1800 * totalTravelers },
          { activity: "🪂 Paragliding", price: 2500 * totalTravelers },
          { activity: "🏄 Surfing lessons", price: 2000 * totalTravelers },
        ],
        [
          { activity: "🔥 Bonfire night", price: 300 * totalTravelers },
          { activity: "⛺ Camping", price: 1000 * totalTravelers },
          { activity: "🌌 Stargazing", price: 200 * totalTravelers },
        ],
      ],
      "relaxing": [
        [
          { activity: "🧘 Yoga session", price: 800 * totalTravelers },
          { activity: "💆 Spa treatment", price: 2500 * totalTravelers },
          { activity: "🌅 Sunrise meditation", price: 300 * totalTravelers },
        ],
        [
          { activity: "🥗 Healthy brunch", price: 600 * totalTravelers },
          { activity: "🍵 Tea ceremony", price: 500 * totalTravelers },
          { activity: "🥙 Light lunch", price: 450 * totalTravelers },
        ],
        [
          { activity: "📚 Beach reading", price: 0 },
          { activity: "🏖️ Sunbathing", price: 0 },
          { activity: "🎵 Relaxing music", price: 0 },
        ],
        [
          { activity: "🌆 Sunset viewing", price: 0 },
          { activity: "🍷 Wine tasting", price: 1200 * totalTravelers },
          { activity: "🌙 Moonlit walk", price: 0 },
        ],
      ],
      "culture": [
        [
          { activity: "🏛️ Historical monuments", price: 500 * totalTravelers },
          { activity: "🎨 Art galleries", price: 600 * totalTravelers },
          { activity: "🏺 Museums", price: 400 * totalTravelers },
        ],
        [
          { activity: "🍜 Traditional cuisine", price: 700 * totalTravelers },
          { activity: "🥘 Cultural restaurant", price: 800 * totalTravelers },
          { activity: "🍱 Local specialty", price: 650 * totalTravelers },
        ],
        [
          { activity: "🎭 Cultural performance", price: 1000 * totalTravelers },
          { activity: "🎪 Local market", price: 300 * totalTravelers },
          { activity: "📸 Photography walk", price: 200 * totalTravelers },
        ],
        [
          { activity: "🎻 Classical concert", price: 1500 * totalTravelers },
          { activity: "🏮 Night bazaar", price: 200 * totalTravelers },
          { activity: "🌃 Heritage walk", price: 400 * totalTravelers },
        ],
      ],
      "nature": [
        [
          { activity: "🌲 Nature trail", price: 300 * totalTravelers },
          { activity: "🦅 Bird watching", price: 600 * totalTravelers },
          { activity: "🌺 Botanical garden", price: 400 * totalTravelers },
        ],
        [
          { activity: "🥗 Farm-to-table", price: 800 * totalTravelers },
          { activity: "🍃 Organic cafe", price: 600 * totalTravelers },
          { activity: "🥤 Fresh juice bar", price: 400 * totalTravelers },
        ],
        [
          { activity: "🏞️ Scenic viewpoint", price: 200 * totalTravelers },
          { activity: "🚶 Hiking expedition", price: 900 * totalTravelers },
          { activity: "📷 Nature photography", price: 500 * totalTravelers },
        ],
        [
          { activity: "🌄 Sunset point", price: 0 },
          { activity: "⛺ Nature camping", price: 1200 * totalTravelers },
          { activity: "🔭 Wildlife spotting", price: 1500 * totalTravelers },
        ],
      ],
      "beach": [
        [
          { activity: "🏖️ Beach morning walk", price: 0 },
          { activity: "🤿 Snorkeling", price: 1500 * totalTravelers },
          { activity: "🏄 Surf lessons", price: 2000 * totalTravelers },
        ],
        [
          { activity: "🦞 Seafood restaurant", price: 1200 * totalTravelers },
          { activity: "🍹 Beach cafe", price: 600 * totalTravelers },
          { activity: "🥥 Fresh coconut", price: 100 * totalTravelers },
        ],
        [
          { activity: "🏊 Beach activities", price: 500 * totalTravelers },
          { activity: "🚤 Boat ride", price: 1800 * totalTravelers },
          { activity: "🏝️ Island hopping", price: 2500 * totalTravelers },
        ],
        [
          { activity: "🌅 Beach sunset", price: 0 },
          { activity: "🎵 Beach party", price: 800 * totalTravelers },
          { activity: "🔥 Beach bonfire", price: 400 * totalTravelers },
        ],
      ],
    };

    const selectedActivities = activities[data.preferences] || activities["family-friendly"];
    
    const hotels = [
      { name: "Grand Palace Hotel", price: hotelPerNight },
      { name: "Comfort Inn & Suites", price: hotelPerNight * 0.8 },
      { name: "Budget Stay Hotel", price: hotelPerNight * 0.6 },
      { name: "Luxury Resort & Spa", price: hotelPerNight * 1.3 },
      { name: "Cozy B&B", price: hotelPerNight * 0.7 },
    ];
    const selectedHotel = hotels[Math.floor(Math.random() * hotels.length)];
    const hotelTotal = selectedHotel.price * (days - 1);
    totalCost += hotelTotal;

    itinerary += `🏨 ACCOMMODATION\n`;
    itinerary += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    itinerary += `${selectedHotel.name}\n`;
    itinerary += `₹${Math.round(selectedHotel.price).toLocaleString()} per night × ${days - 1} night${days > 1 ? 's' : ''}\n`;
    itinerary += `Total: ₹${Math.round(hotelTotal).toLocaleString()}\n\n`;

    for (let day = 1; day <= days; day++) {
      const currentDate = new Date(data.startDate);
      currentDate.setDate(currentDate.getDate() + day - 1);
      const dateStr = currentDate.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });

      itinerary += `\n📍 DAY ${day} - ${dateStr}\n`;
      itinerary += `─────────────────────────────\n`;
      
      let dayTotal = 0;

      if (day === 1) {
        const arrivalLunch = mealsPerDay * 0.3;
        const transport = transportPerDay;
        dayTotal += arrivalLunch + transport;
        totalCost += dayTotal;
        
        itinerary += `🌅 Morning: Arrival & check-in\n`;
        itinerary += `🚖 Airport transfer - ₹${Math.round(transport).toLocaleString()}\n`;
        itinerary += `🍽️ Lunch: Welcome to ${data.destination} - ₹${Math.round(arrivalLunch).toLocaleString()}\n`;
        itinerary += `🏨 Afternoon: Settle in & explore nearby\n`;
        itinerary += `🌆 Evening: Local neighborhood walk (Free)\n`;
      } else if (day === days) {
        const farewellMeal = mealsPerDay * 0.4;
        const transport = transportPerDay;
        dayTotal += farewellMeal + transport;
        totalCost += dayTotal;
        
        itinerary += `🌅 Morning: Final exploration (Free)\n`;
        itinerary += `🍽️ Lunch: Farewell meal - ₹${Math.round(farewellMeal).toLocaleString()}\n`;
        itinerary += `🚖 Airport transfer - ₹${Math.round(transport).toLocaleString()}\n`;
        itinerary += `✈️ Afternoon: Departure\n`;
      } else {
        const morningActivity = selectedActivities[0][Math.floor(Math.random() * selectedActivities[0].length)];
        const breakfast = mealsPerDay * 0.25;
        const lunch = mealsPerDay * 0.35;
        const afternoonActivity = selectedActivities[2][Math.floor(Math.random() * selectedActivities[2].length)];
        const dinner = selectedActivities[1][Math.floor(Math.random() * selectedActivities[1].length)];
        const evening = selectedActivities[3][Math.floor(Math.random() * selectedActivities[3].length)];
        const transport = transportPerDay;
        
        dayTotal = morningActivity.price + breakfast + lunch + afternoonActivity.price + dinner.price + evening.price + transport;
        totalCost += dayTotal;
        
        itinerary += `🌅 Morning: ${morningActivity.activity} - ₹${Math.round(morningActivity.price).toLocaleString()}\n`;
        itinerary += `🍳 Breakfast - ₹${Math.round(breakfast).toLocaleString()}\n`;
        itinerary += `🍽️ Lunch - ₹${Math.round(lunch).toLocaleString()}\n`;
        itinerary += `⛱️ Afternoon: ${afternoonActivity.activity} - ₹${Math.round(afternoonActivity.price).toLocaleString()}\n`;
        itinerary += `🍽️ Dinner: ${dinner.activity} - ₹${Math.round(dinner.price).toLocaleString()}\n`;
        itinerary += `🌙 Evening: ${evening.activity} - ${evening.price > 0 ? `₹${Math.round(evening.price).toLocaleString()}` : 'Free'}\n`;
        itinerary += `🚗 Local transport - ₹${Math.round(transport).toLocaleString()}\n`;
      }
      
      itinerary += `💵 Day ${day} Total: ₹${Math.round(dayTotal).toLocaleString()}\n`;
    }

    itinerary += `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    itinerary += `💰 BUDGET BREAKDOWN\n`;
    itinerary += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    itinerary += `🏨 Accommodation: ₹${Math.round(hotelTotal).toLocaleString()}\n`;
    itinerary += `🍽️ Meals & Dining: ₹${Math.round(mealsPerDay * days).toLocaleString()}\n`;
    itinerary += `🎯 Activities & Attractions: ₹${Math.round(totalCost - hotelTotal - (mealsPerDay * days) - (transportPerDay * days)).toLocaleString()}\n`;
    itinerary += `🚗 Transportation: ₹${Math.round(transportPerDay * days).toLocaleString()}\n`;
    itinerary += `─────────────────────────────\n`;
    itinerary += `💵 TOTAL COST: ₹${Math.round(totalCost).toLocaleString()}\n`;
    
    itinerary += `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    itinerary += `💡 TRAVEL TIPS\n`;
    itinerary += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    itinerary += `✓ Book accommodations early for better rates\n`;
    itinerary += `✓ Check local weather forecast\n`;
    itinerary += `✓ Keep emergency contacts handy\n`;
    itinerary += `✓ Carry necessary medications\n`;
    itinerary += `✓ Consider travel insurance\n`;
    if (data.children > 0) {
      itinerary += `✓ Pack child-friendly snacks\n`;
      itinerary += `✓ Bring entertainment for kids\n`;
    }

    return itinerary;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (tripCount >= 999) {
      toast({
        title: "Trip Limit Reached",
        description: "Please delete some trips to create new ones.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.destination || !formData.startDate || !formData.endDate) {
      toast({
        title: "Missing Information",
        description: "Please fill in destination and travel dates.",
        variant: "destructive",
      });
      return;
    }

    // Validate dates are not in the past
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const startDate = new Date(formData.startDate);
    const endDate = new Date(formData.endDate);

    if (startDate < today) {
      toast({
        title: "Invalid Date",
        description: "Start date cannot be in the past.",
        variant: "destructive",
      });
      return;
    }

    if (endDate < startDate) {
      toast({
        title: "Invalid Date Range",
        description: "End date must be after start date.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);

    setTimeout(() => {
      const structuredData = generateStructuredItinerary(formData);
      const newTrip: Trip = {
        id: Date.now().toString(),
        destination: formData.destination,
        startDate: formData.startDate,
        endDate: formData.endDate,
        adults: formData.adults,
        children: formData.children,
        preferences: formData.preferences,
        itinerary: generateItinerary(formData),
        structuredItinerary: structuredData,
        createdAt: new Date().toISOString(),
      };

      onAddTrip(newTrip);
      setIsGenerating(false);
      
      toast({
        title: "✨ Trip Created!",
        description: `Your ${formData.destination} itinerary is ready.`,
      });

      // Reset form
      setFormData({
        ...formData,
        destination: "",
      });
    }, 1500);
  };

  return (
    <Card className="shadow-soft border-border/50 animate-fade-in">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
          <Calendar className="w-5 h-5 text-primary" />
          Plan Your Trip
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="destination">Destination</Label>
            <Input
              id="destination"
              placeholder="e.g., Bali, Paris, Tokyo"
              value={formData.destination}
              onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
              className="border-border/50 focus:border-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="startDate" className="text-sm">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="border-border/50 focus:border-primary text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate" className="text-sm">End Date</Label>
              <Input
                id="endDate"
                type="date"
                min={formData.startDate || new Date().toISOString().split('T')[0]}
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                className="border-border/50 focus:border-primary text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="adults" className="text-sm">Adults</Label>
              <Input
                id="adults"
                type="number"
                min="1"
                value={formData.adults}
                onChange={(e) => setFormData({ ...formData, adults: parseInt(e.target.value) })}
                className="border-border/50 focus:border-primary text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="children" className="text-sm">Children</Label>
              <Input
                id="children"
                type="number"
                min="0"
                value={formData.children}
                onChange={(e) => setFormData({ ...formData, children: parseInt(e.target.value) })}
                className="border-border/50 focus:border-primary text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="preferences">Travel Style</Label>
            <Select
              value={formData.preferences}
              onValueChange={(value) => setFormData({ ...formData, preferences: value })}
            >
              <SelectTrigger className="border-border/50 focus:border-primary">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="family-friendly">Family Friendly</SelectItem>
                <SelectItem value="adventure">Adventure</SelectItem>
                <SelectItem value="relaxing">Relaxing</SelectItem>
                <SelectItem value="culture">Culture & History</SelectItem>
                <SelectItem value="nature">Nature & Hiking</SelectItem>
                <SelectItem value="beach">Beach & Resort</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-hero hover:opacity-90 transition-opacity shadow-soft"
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>Generating your plan...</>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Itinerary
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
