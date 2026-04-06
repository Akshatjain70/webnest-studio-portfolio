import serviceWebsite from "@/assets/service-website.jpg";
import serviceLanding from "@/assets/service-landing.jpg";
import serviceEcommerce from "@/assets/service-ecommerce.jpg";
import serviceRedesign from "@/assets/service-redesign.jpg";

const services = [
  {
    title: "Website Development",
    description: "Aapke business ke liye modern, fast aur responsive website banayenge jo customers ko impress kare.",
    image: serviceWebsite,
  },
  {
    title: "Landing Page Design",
    description: "High-converting landing pages jo aapke leads aur sales ko boost kare — clean aur professional.",
    image: serviceLanding,
  },
  {
    title: "E-commerce Website",
    description: "Online store banaiye apne products ke liye — payment integration, cart aur sab kuch ready!",
    image: serviceEcommerce,
  },
  {
    title: "Website Redesign",
    description: "Purani website ko naya modern look dein — faster, better aur bilkul fresh design.",
    image: serviceRedesign,
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-background relative">
      <div className="absolute inset-0 bg-neon-blue/[0.02]" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold gradient-text uppercase tracking-wider">Our Services</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3">
            Hum Kya Karte Hain? 🛠️
          </h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
            Har business ke liye professional website — affordable price mein.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="group rounded-2xl overflow-hidden border border-border bg-card card-hover animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="overflow-hidden aspect-video">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
