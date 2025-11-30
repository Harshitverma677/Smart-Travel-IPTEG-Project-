import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trip } from "@/pages/Index";
import { Download, MapPin, FileText, Cloud, Images } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { WeatherForecast } from "./WeatherForecast";
import { DestinationGallery } from "./DestinationGallery";
import { StructuredItinerary } from "./StructuredItinerary";

interface TripDetailsProps {
  trip: Trip;
}

export const TripDetails = ({ trip }: TripDetailsProps) => {
  const { toast } = useToast();

  const handleDownload = () => {
    const blob = new Blob([trip.itinerary], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${trip.destination.replace(/\s+/g, "_")}_itinerary.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Downloaded!",
      description: "Your itinerary has been saved.",
    });
  };

  return (
    <Card className="shadow-soft border-border/50 animate-fade-in">
      <CardHeader className="pb-4 border-b border-border/50">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="flex items-center gap-2 text-2xl mb-2">
              <MapPin className="w-6 h-6 text-primary" />
              {trip.destination}
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              {new Date(trip.startDate).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}{" "}
              -{" "}
              {new Date(trip.endDate).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
          <Button
            onClick={handleDownload}
            className="bg-gradient-warm hover:opacity-90 transition-opacity shadow-warm"
          >
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <Tabs defaultValue="itinerary" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="itinerary" className="text-xs sm:text-sm">
              <FileText className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Itinerary</span>
              <span className="sm:hidden">Plan</span>
            </TabsTrigger>
            <TabsTrigger value="weather" className="text-xs sm:text-sm">
              <Cloud className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Weather</span>
              <span className="sm:hidden">Weather</span>
            </TabsTrigger>
            <TabsTrigger value="photos" className="text-xs sm:text-sm">
              <Images className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Photos</span>
              <span className="sm:hidden">Photos</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="itinerary" className="mt-0">
            <StructuredItinerary trip={trip} />
          </TabsContent>

          <TabsContent value="weather" className="mt-0">
            <WeatherForecast destination={trip.destination} startDate={trip.startDate} />
          </TabsContent>

          <TabsContent value="photos" className="mt-0">
            <DestinationGallery destination={trip.destination} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
