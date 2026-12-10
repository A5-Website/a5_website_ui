import { FullScreen, useFullScreenHandle } from "react-full-screen";
import { Maximize2, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const Simulation = () => {
  const fullscreenHandle = useFullScreenHandle();

  return (
    <main className="mt-[89px] h-[calc(100dvh-89px)] overflow-hidden bg-black">
      <div className="h-full w-full">
        <FullScreen handle={fullscreenHandle} className="h-full w-full">
          <div className="relative h-full w-full overflow-hidden bg-secondary/50">
            <iframe
              src="https://a5-rd.github.io/remas_ui/"
              title="WBE Simulation"
              className="w-full h-full"
              loading="eager"
            />

            <Button
              variant="secondary"
              size="icon"
              className="absolute top-4 right-4 z-10"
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

export default Simulation;
