import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

interface DestinationGalleryProps {
  destination: string;
}

// Replace with your Unsplash API Access Key from https://unsplash.com/developers
const UNSPLASH_ACCESS_KEY = "1y-4TUTjQqTNRRQRfDNY7kpjAy7VsewASo7XZAxXWtY";

export const DestinationGallery = ({ destination }: DestinationGalleryProps) => {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchImages = async () => {
      setLoading(true);
      
      try {
        // Fetch real photos from Unsplash API
        const response = await fetch(
          `https://api.unsplash.com/search/photos?query=${encodeURIComponent(destination)}&per_page=6&orientation=landscape`,
          {
            headers: {
              Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch images");
        }

        const data = await response.json();
        
        if (data.results && data.results.length > 0) {
          const imageUrls = data.results.map((photo: any) => photo.urls.regular);
          setImages(imageUrls);
        } else {
          // Fallback to generic travel images if no results
          const fallbackResponse = await fetch(
            `https://api.unsplash.com/search/photos?query=travel&per_page=6&orientation=landscape`,
            {
              headers: {
                Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
              },
            }
          );
          const fallbackData = await fallbackResponse.json();
          const imageUrls = fallbackData.results.map((photo: any) => photo.urls.regular);
          setImages(imageUrls);
        }
      } catch (error) {
        console.error("Error fetching images:", error);
        toast({
          title: "Image Loading Failed",
          description: "Using placeholder images instead.",
          variant: "destructive",
        });
        
        // Fallback to placeholder images
        setImages([
          `https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop`,
          `https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop`,
          `https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=800&h=600&fit=crop`,
          `https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=600&fit=crop`,
          `https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&h=600&fit=crop`,
          `https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop`,
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [destination, toast]);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="text-center mb-6">
          <Skeleton className="h-8 w-64 mx-auto mb-2" />
          <Skeleton className="h-4 w-48 mx-auto" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="aspect-video w-full rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-foreground mb-2">
          Explore {destination}
        </h3>
        <p className="text-sm text-muted-foreground">
          Stunning views and attractions waiting for you
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((image, index) => (
          <div
            key={index}
            className="group relative aspect-video overflow-hidden rounded-xl border border-border/50 hover:shadow-soft transition-all cursor-pointer"
          >
            <img
              src={image}
              alt={`${destination} view ${index + 1}`}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white text-sm font-medium">{destination}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
