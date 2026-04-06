import serviceWebsite from "@/assets/service-website.jpg";
import serviceLanding from "@/assets/service-landing.jpg";
import serviceEcommerce from "@/assets/service-ecommerce.jpg";
import serviceRedesign from "@/assets/service-redesign.jpg";

const services = [
  {
    title: "Website Development",
    description: "We build modern, fast, and responsive websites for your business that impress your customers.",
    image: serviceWebsite,
  },
  {
    title: "Landing Page Design",
    description: "High-converting landing pages that boost your leads and sales — clean and professional.",
    image: serviceLanding,
  },
  {
    title: "E-commerce Website",
    description: "Set up your own online store with payment integration, shopping cart, and everything you need!",
    image: serviceEcommerce,
  },
  {
    title: "Website Redesign",
    description: "Give your old website a fresh, modern look — faster, better, and completely redesigned.",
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
            What We Do 🛠️
          </h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
            Professional websites for every business — at affordable prices.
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
