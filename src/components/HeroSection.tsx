import { MessageCircle, ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-neon-purple/10 rounded-full blur-[100px]" />

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="animate-fade-up">
          <span className="inline-block gradient-bg text-primary-foreground text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
            Starting from ₹999 only 🔥
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          Grow Your Business with a{" "}
          <span className="gradient-text">Stunning Website</span> 🚀
        </h1>

        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-4 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Affordable, fast & modern websites for your business.
        </p>

        <p className="text-muted-foreground text-sm mb-10 animate-fade-up" style={{ animationDelay: "0.25s" }}>
          Serving clients across India and worldwide 🌍
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.3s" }}>
          <a
            href="#contact"
            className="gradient-bg text-primary-foreground px-8 py-4 rounded-xl text-lg font-semibold hover:opacity-90 transition-all inline-flex items-center justify-center gap-2 neon-glow"
          >
            Get Your Website Now <ArrowRight size={20} />
          </a>
          <a
            href="https://wa.me/917017972246"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-border bg-muted/30 backdrop-blur-sm text-foreground px-8 py-4 rounded-xl text-lg font-semibold hover:bg-muted/50 transition-all inline-flex items-center justify-center gap-2"
          >
            <MessageCircle size={20} /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
