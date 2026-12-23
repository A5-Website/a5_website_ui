import { FullScreen, useFullScreenHandle } from "react-full-screen";
import { Maximize2, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const portalUrl = new URL(import.meta.env.VITE_DIGITAL_PRODUCT_PORTAL_URL || "https://a5-cc.github.io/ai_marketing_ui/#access");
// Browsers keep a framed page for about 10 minutes, even through a refresh. A new address each visit always loads the latest portal.
portalUrl.searchParams.set("v", String(Date.now()));

const MarketingPortal = () => {
  const fullscreenHandle = useFullScreenHandle();

  return (
    <main className="mt-[89px] h-[calc(100dvh-89px)] overflow-hidden bg-black">
      <div className="h-full w-full">
        <FullScreen handle={fullscreenHandle} className="h-full w-full">
          <div
            className="relative h-full w-full overflow-hidden bg-secondary/50"
          >
            <iframe
              src={portalUrl.href}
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
