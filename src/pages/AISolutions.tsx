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

                    <rect x="55" y="70" width="100" height="100" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                    <rect x="260" y="70" width="100" height="100" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                    <rect x="465" y="70" width="100" height="100" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                    <rect x="55" y="350" width="100" height="100" fill="none" stroke="rgba(255,255,255,0.26)" strokeWidth="1" />
                    <rect x="260" y="350" width="100" height="100" fill="none" stroke="rgba(255,255,255,0.26)" strokeWidth="1" />
                    <rect x="465" y="350" width="100" height="100" fill="none" stroke="rgba(255,255,255,0.26)" strokeWidth="1" />

                    <path d="M0 120 H55" stroke="rgba(255,255,255,0.74)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M155 120 H197" stroke="rgba(255,255,255,0.74)" strokeWidth="1.2" fill="none" />
                    <circle cx="205" cy="120" r="8" fill="none" stroke="rgba(255,255,255,0.82)" strokeWidth="1.2" />
                    <path d="M213 120 H260" stroke="rgba(255,255,255,0.74)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M360 120 H402" stroke="rgba(255,255,255,0.74)" strokeWidth="1.2" fill="none" />
                    <circle cx="410" cy="120" r="8" fill="none" stroke="rgba(255,255,255,0.82)" strokeWidth="1.2" />
                    <path d="M418 120 H465" stroke="rgba(255,255,255,0.74)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />

                    <path d="M105 170 V220 H302" stroke="rgba(255,255,255,0.72)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M310 170 V212" stroke="rgba(255,255,255,0.72)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M515 170 V220 H318" stroke="rgba(255,255,255,0.72)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />
                    <circle cx="310" cy="220" r="8" fill="none" stroke="rgba(255,255,255,0.88)" strokeWidth="1.2" />

                    <path d="M310 228 V272" stroke="rgba(255,255,255,0.72)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />
                    <circle cx="310" cy="280" r="8" fill="none" stroke="rgba(255,255,255,0.88)" strokeWidth="1.2" />
                    <path d="M302 280 H105 V350" stroke="rgba(255,255,255,0.72)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M310 288 V350" stroke="rgba(255,255,255,0.72)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M318 280 H515 V350" stroke="rgba(255,255,255,0.72)" strokeWidth="1.2" fill="none" markerEnd="url(#flowArrow)" />

                    <path d="M105 450 V500 H302" stroke="rgba(255,255,255,0.68)" strokeWidth="1.1" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M310 450 V492" stroke="rgba(255,255,255,0.68)" strokeWidth="1.1" fill="none" markerEnd="url(#flowArrow)" />
                    <path d="M515 450 V500 H318" stroke="rgba(255,255,255,0.68)" strokeWidth="1.1" fill="none" markerEnd="url(#flowArrow)" />
                    <circle cx="310" cy="500" r="8" fill="none" stroke="rgba(255,255,255,0.88)" strokeWidth="1.2" />
                    <path d="M310 508 V565 H620" stroke="rgba(255,255,255,0.62)" strokeWidth="1.1" fill="none" />

                    <path d="M55 400 H0" stroke="rgba(255,255,255,0.5)" strokeWidth="1.05" fill="none" />
                    <path d="M565 400 H620" stroke="rgba(255,255,255,0.5)" strokeWidth="1.05" fill="none" />

                    <circle r="4" fill="rgba(0,0,0,0.98)">
                      <animateMotion dur="8s" repeatCount="indefinite" rotate="auto">
                        <mpath href="#flowPathA" />
                      </animateMotion>
                    </circle>
                    <circle r="4" fill="rgba(0,0,0,0.98)">
                      <animateMotion dur="8s" begin="1.5s" repeatCount="indefinite" rotate="auto">
                        <mpath href="#flowPathB" />
                      </animateMotion>
                    </circle>
                    <circle r="4" fill="rgba(0,0,0,0.98)">
                      <animateMotion dur="8s" begin="3s" repeatCount="indefinite" rotate="auto">
                        <mpath href="#flowPathC" />
                      </animateMotion>
                    </circle>

                    <path id="flowPathA" d="M0 120 H55 M155 120 H197 M213 120 H260 M105 170 V220 H302 M302 280 H105 V350 M105 450 V500 H302 M310 508 V565 H620" fill="none" stroke="transparent" strokeWidth="0" />
                    <path id="flowPathB" d="M360 120 H402 M418 120 H465 M310 170 V212 M310 228 V272 M310 288 V350 M310 450 V492 M310 508 V565 H620" fill="none" stroke="transparent" strokeWidth="0" />
                    <path id="flowPathC" d="M515 170 V220 H318 M318 280 H515 V350 M515 450 V500 H318 M310 508 V565 H620" fill="none" stroke="transparent" strokeWidth="0" />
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
