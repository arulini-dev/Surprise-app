import { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { eventCategories, eventPackages, formatPrice } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function EventsPage() {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get("category") || "all";
  const [selectedCategory, setSelectedCategory] = useState(initialCat);

  const filteredPackages = useMemo(() => {
    if (selectedCategory === "all") return eventPackages;
    return eventPackages.filter((p) => p.categoryId === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
              Browse Event Packages
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Find the perfect package for your surprise celebration
            </p>
          </motion.div>

          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === "all"
                  ? "bg-secondary text-secondary-foreground shadow-gold"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              All Events
            </button>
            {eventCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat.id
                    ? "bg-secondary text-secondary-foreground shadow-gold"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat.icon} {cat.title}
              </button>
            ))}
          </div>

          {/* Packages grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPackages.map((pkg, i) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`relative bg-card rounded-xl border shadow-soft hover:shadow-elevated transition-all hover:-translate-y-1 ${
                  pkg.popular ? "border-secondary" : "border-border"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-bold">
                    Most Popular
                  </div>
                )}
                <div className="p-6">
                  <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                    {eventCategories.find((c) => c.id === pkg.categoryId)?.title}
                  </div>
                  <h3 className="font-display text-xl font-bold text-card-foreground mb-2">{pkg.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{pkg.description}</p>
                  <div className="mb-5">
                    <span className="text-3xl font-bold text-secondary">{formatPrice(pkg.basePrice)}</span>
                    <span className="text-muted-foreground text-sm ml-1">starting</span>
                  </div>
                  <ul className="space-y-2 mb-6">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-card-foreground">
                        <Check className="h-4 w-4 text-secondary flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to={`/book/${pkg.id}`}>
                    <Button
                      className={`w-full ${
                        pkg.popular
                          ? "bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-gold"
                          : "bg-primary text-primary-foreground hover:bg-primary/90"
                      }`}
                    >
                      Select Package <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
