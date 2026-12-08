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

          <div className="max-w-4xl space-y-6 text-lg text-foreground/90 leading-relaxed text-justify">
            <h2 className="text-3xl md:text-4xl font-display font-light text-foreground pt-2">
              Custom AI Systems
            </h2>

            <p>
              Atom 5 builds commercial AI systems for clients who need outcomes that out-of-the-box tools cannot reliably deliver. We
              design and implement data ecosystems, complex data pipelines, and sophisticated AI systems tailored to specific business
              goals, operational constraints, and real-world performance requirements.
            </p>

            <p>
              Our client process is structured and transparent: functional requirements are written so non-technical stakeholders can
              review and approve them, project roadmaps are mapped to clear timelines, and detailed internal technical plans are
              maintained for execution and can be shared with clients upon request. We offer flexible ownership and deployment options,
              including client-owned infrastructure or A5-managed operations with ongoing support, tailored to each team’s security,
              compliance, and scaling requirements.
            </p>

            <h3 className="text-2xl md:text-3xl font-display font-light text-foreground pt-2">
              AI Marketing
            </h3>

            <p>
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
          </div>
        </div>
      </main>

      <div className="h-24 md:h-32 bg-black" aria-hidden="true" />
    </div>
  );
};

export default AISolutions;
