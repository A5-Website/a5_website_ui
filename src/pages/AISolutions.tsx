import Navigation from "@/components/Navigation";
import { NavLink } from "@/components/NavLink";

const AISolutions = () => {
  return (
    <div className="min-h-screen bg-black relative">
      <Navigation />
      
      <main className="relative z-10 pt-32 pb-16 px-8">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-8">
            AI Solutions
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mb-12 rounded-full" />

          <div className="space-y-6 text-lg text-foreground/90 leading-relaxed text-justify">
            <h2 className="text-3xl md:text-4xl font-display font-light text-foreground pt-2">
              Custom AI Systems
            </h2>

            <section className="relative mx-auto max-w-5xl md:py-6">
              <div className="md:flex md:items-start md:gap-10">
                <div className="md:w-[42%]" aria-hidden="true">
                  <svg viewBox="0 0 620 760" className="w-full h-auto" role="img">
                    <defs>
                      <marker id="flowArrow" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="strokeWidth">
                        <path d="M0,0 L8,4 L0,8" fill="none" stroke="rgba(255,255,255,0.82)" strokeWidth="1.3" />
                      </marker>
                    </defs>

                    <rect x="260" y="38" width="100" height="100" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                    <rect x="60" y="250" width="100" height="100" fill="none" stroke="rgba(255,255,255,0.26)" strokeWidth="1" />
                    <rect x="260" y="250" width="100" height="100" fill="none" stroke="rgba(255,255,255,0.24)" strokeWidth="1" />
                    <rect x="460" y="250" width="100" height="100" fill="none" stroke="rgba(255,255,255,0.26)" strokeWidth="1" />
                    <rect x="60" y="520" width="100" height="100" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
                    <rect x="260" y="520" width="100" height="100" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
                    <rect x="460" y="520" width="100" height="100" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />

                    <path d="M0 88 H260" stroke="rgba(255,255,255,0.74)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M360 88 H620" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" fill="none" />

                    <path d="M310 138 V182" stroke="rgba(255,255,255,0.74)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />
                    <circle cx="310" cy="190" r="8" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.2" />

                    <path d="M302 190 H110 V250" stroke="rgba(255,255,255,0.74)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M310 198 V250" stroke="rgba(255,255,255,0.7)" strokeWidth="1.15" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M318 190 H510 V250" stroke="rgba(255,255,255,0.74)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />

                    <path d="M110 350 V420 H302" stroke="rgba(255,255,255,0.74)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M310 350 V412" stroke="rgba(255,255,255,0.7)" strokeWidth="1.15" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M510 350 V420 H318" stroke="rgba(255,255,255,0.74)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />
                    <circle cx="310" cy="420" r="8" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.2" />

                    <path d="M310 428 V462" stroke="rgba(255,255,255,0.7)" strokeWidth="1.15" fill="none" markerEnd="url(#flowArrow)" />
                    <circle cx="310" cy="470" r="8" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.2" />

                    <path d="M302 470 H110 V520" stroke="rgba(255,255,255,0.68)" strokeWidth="1.1" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M310 478 V520" stroke="rgba(255,255,255,0.68)" strokeWidth="1.1" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M318 470 H510 V520" stroke="rgba(255,255,255,0.68)" strokeWidth="1.1" fill="none" markerEnd="url(#flowArrow)" />

                    <path d="M110 620 V690 H302" stroke="rgba(255,255,255,0.65)" strokeWidth="1.1" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M310 620 V682" stroke="rgba(255,255,255,0.65)" strokeWidth="1.1" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M510 620 V690 H318" stroke="rgba(255,255,255,0.65)" strokeWidth="1.1" fill="none" markerEnd="url(#flowArrow)" />
                    <circle cx="310" cy="690" r="8" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.2" />

                    <path d="M310 698 V742" stroke="rgba(255,255,255,0.6)" strokeWidth="1.05" fill="none" />

                    <path d="M60 300 H0" stroke="rgba(255,255,255,0.5)" strokeWidth="1.05" fill="none" />
                    <path d="M560 300 H620" stroke="rgba(255,255,255,0.5)" strokeWidth="1.05" fill="none" />


                    <circle r="4" fill="rgba(0,0,0,0.98)">
                      <animateMotion dur="8s" repeatCount="indefinite" rotate="auto">
                        <mpath href="#flowPathA" />
                      </animateMotion>
                    </circle>
                    <circle r="4" fill="rgba(0,0,0,0.98)">
                      <animateMotion dur="8s" begin="1.4s" repeatCount="indefinite" rotate="auto">
                        <mpath href="#flowPathB" />
                      </animateMotion>
                    </circle>
                    <circle r="4" fill="rgba(0,0,0,0.98)">
                      <animateMotion dur="8s" begin="2.8s" repeatCount="indefinite" rotate="auto">
                        <mpath href="#flowPathC" />
                      </animateMotion>
                    </circle>

                    <circle r="3.5" fill="rgba(0,0,0,0.95)">
                      <animateMotion dur="8s" begin="0.9s" repeatCount="indefinite" rotate="auto">
                        <mpath href="#flowPathD" />
                      </animateMotion>
                    </circle>
                    <path id="flowPathA" d="M0 88 H260" fill="none" stroke="transparent" strokeWidth="0" />
                    <path id="flowPathB" d="M310 138 V182" fill="none" stroke="transparent" strokeWidth="0" />
                    <path id="flowPathC" d="M302 190 H110 V250" fill="none" stroke="transparent" strokeWidth="0" />
                    <path id="flowPathD" d="M318 190 H510 V250" fill="none" stroke="transparent" strokeWidth="0" />
                  </svg>
                </div>

                <div className="mt-8 md:mt-0 md:w-[58%] space-y-8">
                  <p>
                    Atom 5 builds commercial AI systems for clients who need outcomes that out-of-the-box tools cannot reliably deliver.
                    We design and implement data ecosystems, complex data pipelines, and sophisticated AI systems tailored to specific
                    business goals, operational constraints, and real-world performance requirements.
                  </p>

                  <p>
                    Our client process is structured and transparent: functional requirements are written so non-technical stakeholders
                    can review and approve them, project roadmaps are mapped to clear timelines, and detailed internal technical plans
                    are maintained for execution and can be shared with clients upon request. We offer flexible ownership and deployment
                    options, including client-owned infrastructure or A5-managed operations with ongoing support, tailored to each team’s
                    security, compliance, and scaling requirements.
                  </p>
                </div>
              </div>

              <h3 className="text-2xl md:text-3xl font-display font-light text-foreground pt-8">
                AI Marketing
              </h3>

              <p className="mt-2">
                We provide a dedicated marketing portal focused on measurable lead generation: businesses onboard with their offer details
                and spend preferences, campaigns are managed with buyer-intent and conversion tracking, and internal teams can review
                performance metrics and chatbot-assisted analysis in one workflow. Access the{" "}
                <NavLink
                  to="/marketing-portal"
                  className="text-primary hover:text-accent transition-colors font-semibold underline decoration-primary/50 hover:decoration-accent"
                >
                  marketing portal
                </NavLink>
                .
              </p>
            </section>
          </div>
        </div>
      </main>

      <div className="h-24 md:h-32 bg-black" aria-hidden="true" />
    </div>
  );
};

export default AISolutions;
