import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, HeadphonesIcon, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const EmergencyCall = () => {
  const { toast } = useToast();

  const handleEmergencyCall = () => {
    // In a real app, this would initiate a phone call
    toast({
      title: "Emergency Contact",
      description: "Connecting to emergency services...",
      duration: 3000,
    });
  };

  const handleSupportCall = () => {
    // In a real app, this would initiate a phone call to support
    toast({
      title: "Customer Support",
      description: "Connecting to our travel support team...",
      duration: 3000,
    });
  };

  return (
    <Card className="shadow-soft border-border/50 bg-gradient-to-br from-card to-muted/10">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Phone className="w-5 h-5 text-primary" />
          Quick Contact
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button
          onClick={handleEmergencyCall}
          className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground shadow-md"
          size="lg"
        >
          <AlertCircle className="w-4 h-4 mr-2" />
          Emergency: 911
        </Button>
        
        <Button
          onClick={handleSupportCall}
          variant="outline"
          className="w-full border-2 hover:bg-accent/10"
          size="lg"
        >
          <HeadphonesIcon className="w-4 h-4 mr-2" />
          Travel Support
        </Button>

        <div className="pt-3 border-t border-border/50">
          <p className="text-xs text-muted-foreground text-center">
            24/7 assistance for your journey
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
