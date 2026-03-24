import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Calendar, Gift, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { eventCategories, formatPrice } from "@/lib/data";
import heroBg from "@/assets/hero-celebration.jpg";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const steps = [
  { icon: <Sparkles className="h-6 w-6" />, title: "Choose Your Event", description: "Select from birthdays, proposals, anniversaries, or special occasions" },
  { icon: <Gift className="h-6 w-6" />, title: "Customize Package", description: "Pick your perfect package and add extras like photography, LEDs, and more" },
  { icon: <Calendar className="h-6 w-6" />, title: "Book Your Slot", description: "Choose your preferred date and time slot for the celebration" },
  { icon: <Star className="h-6 w-6" />, title: "Enjoy the Magic", description: "Sit back while we create an unforgettable surprise experience" },
];

const stats = [
  { value: "500+", label: "Events Delivered" },
  { value: "4.9★", label: "Average Rating" },
  { value: "50+", label: "Venue Partners" },
  { value: "100%", label: "Happy Customers" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Celebration" className="w-full h-full object-cover" />
          <div className="absolute inset-0 gradient-hero opacity-80" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center pt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-6 backdrop-blur-sm border border-secondary/30">
              ✨ #1 Surprise Event Platform
            </span>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
              Create Moments That
              <br />
              <span className="text-gradient-gold">Last Forever</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8 font-body">
              Plan, customize, and book stunning surprise celebrations. From intimate proposals to grand birthday bashes — we handle everything.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/events">
                <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-gold text-base px-8">
                  Explore Events <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <a href="#how-it-works">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base px-8">
                  How It Works
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-3xl mx-auto"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-secondary">{stat.value}</div>
                <div className="text-sm text-primary-foreground/60">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Celebrate Every Occasion
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Choose from our curated event categories, each designed to create magical moments
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {eventCategories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={`/events?category=${cat.id}`}>
                  <div className="group relative bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border border-border">
                    <div className="h-48 gradient-hero flex items-center justify-center text-6xl">
                      {cat.icon}
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-lg font-semibold text-card-foreground mb-1">{cat.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{cat.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-secondary">Starting {formatPrice(cat.startingPrice)}</span>
                        <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-secondary transition-colors" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Four simple steps to your perfect surprise celebration
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4 text-secondary">
                  {step.icon}
                </div>
                <div className="text-xs font-bold text-secondary mb-2">STEP {i + 1}</div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Create Magic?
            </h2>
            <p className="text-primary-foreground/70 max-w-xl mx-auto mb-8">
              Start planning the perfect surprise event today. Browse our packages and customize your celebration.
            </p>
            <Link to="/events">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-gold text-base px-8">
                Start Planning <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
