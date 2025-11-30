import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Clock, IndianRupee } from "lucide-react";
import { Activity } from "@/pages/Index";

interface ActivityCardProps {
  activity: Activity;
  timeOfDay: string;
  travelers: number;
}

export const ActivityCard = ({ activity, timeOfDay, travelers }: ActivityCardProps) => {
  return (
    <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="w-2 h-full bg-gradient-hero rounded-full" />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold text-muted-foreground bg-muted px-2 py-1 rounded-full">
                {timeOfDay}
              </span>
            </div>
            <h4 className="font-semibold text-lg mb-1">{activity.name}</h4>
            <p className="text-sm text-muted-foreground mb-3">{activity.description}</p>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{activity.duration}</span>
              </div>
              {activity.price > 0 && (
                <div className="flex items-center gap-1 font-semibold text-primary">
                  <IndianRupee className="w-4 h-4" />
                  <span>{(activity.price).toLocaleString()}</span>
                </div>
              )}
              {activity.price === 0 && (
                <span className="text-green-600 font-semibold">Free</span>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
