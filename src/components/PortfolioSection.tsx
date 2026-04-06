import portfolioRestaurant from "@/assets/portfolio-restaurant.jpg";
import portfolioFitness from "@/assets/portfolio-fitness.jpg";
import portfolioFashion from "@/assets/portfolio-fashion.jpg";
import portfolioRealestate from "@/assets/portfolio-realestate.jpg";

const projects = [
  {
    title: "Restaurant Website",
    description: "A premium restaurant website with online menu, reservations, and beautiful food photography.",
    image: portfolioRestaurant,
  },
  {
    title: "Fitness Studio",
    description: "Bold & energetic gym website with membership plans, trainer profiles, and class scheduling.",
    image: portfolioFitness,
  },
  {
    title: "Fashion E-commerce",
    description: "Modern online fashion store with product catalog, cart, and secure payment integration.",
    image: portfolioFashion,
  },
  {
    title: "Real Estate Platform",
    description: "Property listing website with search filters, image galleries, and contact forms.",
    image: portfolioRealestate,
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-24 relative" style={{ background: "var(--gradient-hero)" }}>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold gradient-text uppercase tracking-wider">Portfolio</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3">
            Humara Kaam Dekho 🎨
          </h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
            Real projects, real results — check karo humara recent work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="group relative rounded-2xl overflow-hidden border border-border card-hover animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center p-6">
                <div className="text-center">
                  <h3 className="font-display text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm">{project.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
