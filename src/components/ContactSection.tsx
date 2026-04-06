import { useState } from "react";
import { Send, Phone, Mail, Instagram, MessageCircle } from "lucide-react";

const ContactSection = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi, I'm ${name} (${email}). ${message}`;
    window.open(`https://wa.me/917017972246?text=${encodeURIComponent(text)}`, "_blank");
  };

  const handleEmail = () => {
    const subject = `Inquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.open(`mailto:studiowebnest05@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  };

  return (
    <section id="contact" className="py-24 relative" style={{ background: "var(--gradient-hero)" }}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold gradient-text uppercase tracking-wider">Contact</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3">
            Let's Build Something Amazing 🤝
          </h2>
          <p className="text-muted-foreground mt-3">
            Tell us about your project — we're ready to help!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <form onSubmit={handleWhatsApp} className="space-y-5 animate-fade-up">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Your Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Your Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Your Message</label>
              <textarea
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                placeholder="Tell us about your project..."
                className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="gradient-bg text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-all inline-flex items-center justify-center gap-2 flex-1"
              >
                <MessageCircle size={18} /> Send via WhatsApp
              </button>
              <button
                type="button"
                onClick={handleEmail}
                className="border border-border bg-card text-foreground px-6 py-3 rounded-xl font-semibold hover:bg-muted/50 transition-all inline-flex items-center justify-center gap-2 flex-1"
              >
                <Send size={18} /> Send via Email
              </button>
            </div>
          </form>

          {/* Contact Info */}
          <div className="space-y-6 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="p-6 rounded-2xl border border-border bg-card">
              <h3 className="font-display text-lg font-semibold mb-4">Get in Touch</h3>
              <div className="space-y-4">
                <a href="tel:+917017972246" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                  <Phone size={18} className="text-primary" />
                  <span>+91 7017972246</span>
                </a>
                <a href="mailto:studiowebnest05@gmail.com" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                  <Mail size={18} className="text-primary" />
                  <span>studiowebnest05@gmail.com</span>
                </a>
                <a href="https://www.instagram.com/webnest_studio05" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                  <Instagram size={18} className="text-accent" />
                  <span>@webnest_studio05</span>
                </a>
              </div>
            </div>

            <a
              href="https://www.instagram.com/webnest_studio05"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full border border-border bg-card text-foreground px-6 py-4 rounded-xl font-semibold hover:bg-muted/50 transition-all text-center"
            >
              <Instagram size={18} className="inline mr-2" />
              Contact on Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
