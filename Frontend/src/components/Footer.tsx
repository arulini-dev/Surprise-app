import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-secondary" />
              <span className="font-display text-lg font-bold">Surprizo</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Creating unforgettable surprise celebrations. From intimate moments to grand events, we make every occasion magical.
            </p>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">Home</Link>
              <Link to="/events" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">Browse Events</Link>
              <Link to="/admin" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">Admin Dashboard</Link>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4">Contact</h4>
            <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
              <p>📧 hello@surprizo.com</p>
              <p>📞 0775817182</p>
              <p>📍 Jaffna, Sri Lanka</p>
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 mt-8 pt-6 text-center text-sm text-primary-foreground/50">
          © 2026 Surprizo. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
