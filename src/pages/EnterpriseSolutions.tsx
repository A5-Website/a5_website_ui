import { NavLink } from "@/components/NavLink";

const EnterpriseSolutions = () => {
  return (
    <div className="min-h-screen bg-black relative">
      <main className="relative z-10 pt-32 pb-16 px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-8">
            Enterprise Solutions
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mb-12 rounded-full" />

          <div className="max-w-4xl space-y-6 text-lg text-foreground/90 leading-relaxed text-justify">
            <h2 className="text-3xl md:text-4xl font-display font-light text-foreground pt-2">
              Custom AI Systems
            </h2>

            <p>
              Atom 5 designs and builds custom AI systems for business goals that off-the-shelf tools cannot meet, including tailored data ecosystems, pipelines, and applications. We define clear requirements and delivery plans with each client, then deploy on client-owned or A5-managed infrastructure with ongoing support—balancing performance, security, and scalability.
            </p>

            <h3 className="text-2xl md:text-3xl font-display font-light text-foreground pt-2">
              AI Marketing
            </h3>

            <p>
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

          </div>
        </div>
      </main>

      <div className="h-24 md:h-32 bg-black" aria-hidden="true" />
    </div>
  );
};

export default EnterpriseSolutions;
