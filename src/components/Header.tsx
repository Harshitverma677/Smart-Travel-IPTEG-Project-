import { Palmtree } from "lucide-react";

export const Header = () => {
  return (
    <header className="bg-gradient-hero text-primary-foreground shadow-soft sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 md:py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
              <Palmtree className="w-6 h-6 md:w-7 md:h-7" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                Smart Travel Planner
              </h1>
              <p className="text-sm text-white/80 hidden md:block">
                Plan your perfect getaway with AI assistance
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
