import Navigation from "@/components/Navigation";

const AISolutions = () => {
  const portalUrl = "https://a5-cc.github.io/digital_product_ui/";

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

                    <rect x="180" y="44" width="270" height="100" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                    <rect x="55" y="260" width="220" height="100" fill="none" stroke="rgba(255,255,255,0.26)" strokeWidth="1" />
                    <rect x="370" y="260" width="205" height="100" fill="none" stroke="rgba(255,255,255,0.26)" strokeWidth="1" />
                    <rect x="94" y="520" width="220" height="88" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
                    <rect x="380" y="520" width="190" height="88" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />

                    <path d="M0 94 H180" stroke="rgba(255,255,255,0.74)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M450 94 H620" stroke="rgba(255,255,255,0.74)" strokeWidth="1.2" fill="none" />

                    <path d="M315 144 V182" stroke="rgba(255,255,255,0.74)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />
                    <circle cx="315" cy="190" r="8" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.2" />

                    <path d="M307 190 H165 V260" stroke="rgba(255,255,255,0.74)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M323 190 H472 V260" stroke="rgba(255,255,255,0.74)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />

                    <path d="M165 360 V440 H307" stroke="rgba(255,255,255,0.74)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M472 360 V440 H323" stroke="rgba(255,255,255,0.74)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />
                    <circle cx="315" cy="440" r="8" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.2" />

                    <path d="M315 448 V484" stroke="rgba(255,255,255,0.7)" strokeWidth="1.15" fill="none" markerEnd="url(#flowArrow)" />
                    <circle cx="315" cy="492" r="8" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.2" />

                    <path d="M307 492 H204 V520" stroke="rgba(255,255,255,0.68)" strokeWidth="1.1" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M323 492 H475 V520" stroke="rgba(255,255,255,0.68)" strokeWidth="1.1" fill="none" markerEnd="url(#flowArrow)" />

                    <path d="M204 608 V670 H307" stroke="rgba(255,255,255,0.65)" strokeWidth="1.1" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M475 608 V670 H323" stroke="rgba(255,255,255,0.65)" strokeWidth="1.1" fill="none" markerEnd="url(#flowArrow)" />
                    <circle cx="315" cy="670" r="8" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.2" />

                    <path d="M315 678 V742 H620" stroke="rgba(255,255,255,0.6)" strokeWidth="1.05" fill="none" />

                    <path d="M55 310 H0" stroke="rgba(255,255,255,0.5)" strokeWidth="1.05" fill="none" />
                    <path d="M575 328 H620" stroke="rgba(255,255,255,0.5)" strokeWidth="1.05" fill="none" />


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
                    <path id="flowPathA" d="M0 94 H180 M315 144 V182 M307 190 H165 V260 M165 360 V440 H307 M315 448 V484 M307 492 H204 V520 M204 608 V670 H307 M315 678 V742 H620" fill="none" stroke="transparent" strokeWidth="0" />
                    <path id="flowPathB" d="M450 94 H620 M315 144 V182 M323 190 H472 V260 M472 360 V440 H323 M315 448 V484 M323 492 H475 V520 M475 608 V670 H323 M315 678 V742 H620" fill="none" stroke="transparent" strokeWidth="0" />
                    <path id="flowPathC" d="M0 94 H180 M315 144 V182 M307 190 H165 V260 M165 360 V440 H307 M315 448 V484 M307 492 H204 V520 M204 608 V670 H307" fill="none" stroke="transparent" strokeWidth="0" />
                    <path id="flowPathD" d="M450 94 H620 M315 144 V182 M323 190 H472 V260 M472 360 V440 H323 M315 448 V484 M323 492 H475 V520 M475 608 V670 H323" fill="none" stroke="transparent" strokeWidth="0" />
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
                <a
                  href={portalUrl}
                  className="text-primary hover:text-accent transition-colors font-semibold underline decoration-primary/50 hover:decoration-accent"
                >
                  marketing portal
                </a>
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
