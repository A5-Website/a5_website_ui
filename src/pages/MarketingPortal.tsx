const portalUrl = import.meta.env.VITE_DIGITAL_PRODUCT_PORTAL_URL || "https://a5-cc.github.io/digital_product_ui/";

const MarketingPortal = () => {
  return (
    <div className="min-h-screen bg-black relative">
      <main className="relative z-10 pt-32 pb-16 px-8">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-8">Marketing Portal</h1>
          <div className="h-1 w-24 bg-foreground/30 mb-12 rounded-full" />

          <div className="space-y-6 text-lg text-foreground/90 leading-relaxed text-justify">
            <p>
              Our marketing platform is built for businesses that want qualified leads at predictable cost. We create and manage
              ad campaigns, monitor buyer-intent signals, and route high-likelihood prospects into lead flows that align with each
              client’s product or service goals.
            </p>

            <p>
              Once a potential customer submits a form, lead delivery and pricing are handled through the client portal. Businesses
              can onboard with their offer URL, company profile, and spend settings, then use the portal workflow to track how lead
              quality and campaign performance evolve over time. Access the portal login{" "}
              <a
                href={portalUrl}
                target="_blank"
                rel="noreferrer"
                className="text-foreground underline decoration-foreground/40 hover:decoration-foreground transition-colors font-semibold"
              >
                here
              </a>
              .
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MarketingPortal;
