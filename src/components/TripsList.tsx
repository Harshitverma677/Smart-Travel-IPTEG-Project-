import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trip } from "@/pages/Index";
import { Calendar, Users, Wallet, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface TripsListProps {
  trips: Trip[];
  selectedTrip: Trip | null;
  onSelectTrip: (trip: Trip) => void;
  onDeleteTrip: (id: string) => void;
}

export const TripsList = ({ trips, selectedTrip, onSelectTrip, onDeleteTrip }: TripsListProps) => {
  if (trips.length === 0) {
    return null;
  }

  return (
    <Card className="shadow-soft border-border/50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center justify-between text-xl">
          <span>Saved Trips</span>
          <span className="text-sm font-normal text-muted-foreground">({trips.length})</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {trips.map((trip) => (
          <div
            key={trip.id}
            onClick={() => onSelectTrip(trip)}
            className={cn(
              "p-4 rounded-xl border-2 transition-all cursor-pointer group hover:shadow-md",
              selectedTrip?.id === trip.id
                ? "border-primary bg-primary/5 shadow-soft"
                : "border-border/50 bg-card hover:border-primary/50"
            )}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-base truncate mb-1 text-foreground">
                  {trip.destination}
                </h4>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(trip.startDate).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}{" "}
                  -{" "}
                  {new Date(trip.endDate).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteTrip(trip.id);
                }}
                className="text-destructive hover:text-destructive hover:bg-destructive/10 -mt-1"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                <span>{trip.adults + trip.children}</span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
