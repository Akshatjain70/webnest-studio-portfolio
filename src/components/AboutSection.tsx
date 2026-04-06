import { Code2, Rocket, Heart, Globe } from "lucide-react";

const stats = [
  { icon: Code2, label: "Projects Delivered", value: "50+" },
  { icon: Rocket, label: "Happy Clients", value: "40+" },
  { icon: Heart, label: "Client Satisfaction", value: "100%" },
  { icon: Globe, label: "Countries Served", value: "5+" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold gradient-text uppercase tracking-wider">About Us</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3 mb-6">
            Hi, I'm the Developer Behind WebNest Studio 👋
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Main ek passionate web developer hoon jo small businesses aur startups ko online grow karne mein help karta hoon. 
            Mera goal hai — affordable price mein world-class websites banana jo aapke business ko next level pe le jaaye. 
            Har project mein main apna best deta hoon, kyunki aapki success hi meri success hai! 💪
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl border border-border bg-card card-hover animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl gradient-bg mb-4">
                <stat.icon size={24} className="text-primary-foreground" />
              </div>
              <div className="font-display text-2xl font-bold gradient-text">{stat.value}</div>
              <div className="text-muted-foreground text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
