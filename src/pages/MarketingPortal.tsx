import { FullScreen, useFullScreenHandle } from "react-full-screen";
import { Maximize2, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const portalUrl = import.meta.env.VITE_DIGITAL_PRODUCT_PORTAL_URL || "https://a5-cc.github.io/digital_product_ui/";

const MarketingPortal = () => {
  const fullscreenHandle = useFullScreenHandle();

  return (
    <main className="min-h-screen bg-black pt-32 pb-16 px-8">
      <div className="max-w-6xl mx-auto">
        <FullScreen handle={fullscreenHandle}>
          <div
            className={`relative bg-secondary/50 border border-border rounded-lg overflow-hidden ${
              fullscreenHandle.active ? "w-screen h-screen" : "aspect-video"
            }`}
          >
            <iframe
              src={portalUrl}
              title="Digital Products Portal"
              className="w-full h-full"
              loading="eager"
            />

            <Button
              variant="secondary"
              size="icon"
              className="absolute top-4 right-4 z-10"
              aria-label={fullscreenHandle.active ? "Exit full screen" : "Enter full screen"}
              onClick={() =>
                fullscreenHandle.active
                  ? fullscreenHandle.exit()
                  : fullscreenHandle.enter()
              }
            >
              {fullscreenHandle.active ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </Button>
          </div>
        </FullScreen>
      </div>
    </main>
  );
};

export default MarketingPortal;
