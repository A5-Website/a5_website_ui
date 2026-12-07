import Navigation from "@/components/Navigation";
import { NavLink } from "@/components/NavLink";
import { BrainNetworkDecoration } from "@/components/ui/brain-network-decoration";

const Research = () => {
  return (
    <div className="min-h-screen bg-black relative">
      <Navigation />
      
      <main className="relative z-10 pt-32 pb-16 px-8">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-8">
            Research
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mb-12 rounded-full" />

          <div className="space-y-9 text-lg text-foreground/90 leading-relaxed text-justify relative z-10">
            <h3 className="text-2xl md:text-3xl font-display font-light text-foreground pt-2">
              Reverse Engineering the Brain
            </h3>

            <div className="float-none lg:float-right lg:w-[470px] lg:ml-8 lg:mb-4 lg:-mr-16 lg:-mt-[17vh] w-full max-w-[520px] mx-auto lg:mx-0 relative z-20">
              <BrainNetworkDecoration />
            </div> 

            <p className="lg:mr-10">
              At Atom 5, we are developing a novel cognitive architecture at the intersection of symbolic AI, knowledge graphs, and computational models of cognition. Our long-term ambition is to contribute to software-based Whole-Brain Emulation (WBE) by developing cognitive architectures that model how capabilities such as perception, memory, and reasoning can arise from interacting processes.
            </p>

            <p className="lg:mr-10 pt-5 lg:pt-8">
              Our architecture extends knowledge graph theory through two primary structures: <strong>Maps</strong>, which represent evolving mental and environmental states across multiple layers, and <strong>Thought objects</strong>, which traverse and modify Maps to perform inference, form associations, and guide decision-making. We are investigating how this design can support capabilities such as generalization from sparse data, episodic memory, and learning through experience.
            </p>

            <p className="clear-both pt-2 lg:mr-0">
              We have developed a working simulation of the architecture, available to explore{" "}
              <NavLink
                to="/simulation"
                className="text-primary hover:text-accent transition-colors font-semibold underline decoration-primary/50 hover:decoration-accent"
              >
                here
              </NavLink>, that demonstrates how these components interact in real time. Our current research focuses on testing foundational cognitive capabilities within this framework. Over the longer term, we aim to develop a more comprehensive computational model of cognitive processes, helping bridge research in neuroscience and machine intelligence.
            </p>
          </div>
        </div>
      </main>

      <div className="h-24 md:h-32 bg-black" aria-hidden="true" />
    </div>
  );
};

export default Research;
