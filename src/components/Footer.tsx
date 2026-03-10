import { Link } from "react-router-dom";
import { Heart, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-warm-brown text-cream">
      <div className="container mx-auto section-padding">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <h3 className="font-display text-2xl font-semibold mb-4">
              Bloom<span className="text-rose-gold">.</span>Maternity
            </h3>
            <p className="font-body text-cream/70 text-sm leading-relaxed">
              Where every mother is cherished, and every birth is a celebration of life.
            </p>
          </div>
          <div>
            <h4 className="font-display text-lg mb-4">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {["Home", "Services", "Consultants", "Journey"].map((link) => (
                <Link key={link} to={link === "Home" ? "/" : `/${link.toLowerCase()}`} className="font-body text-sm text-cream/70 hover:text-rose-gold transition-colors">
                  {link}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display text-lg mb-4">Contact</h4>
            <div className="flex flex-col gap-3 font-body text-sm text-cream/70">
              <span className="flex items-center gap-2"><Phone size={14} /> +1 (800) BLOOM-01</span>
              <span className="flex items-center gap-2"><Mail size={14} /> care@bloommaternity.com</span>
              <span className="flex items-center gap-2"><MapPin size={14} /> 120 Serenity Lane, Beverly Hills</span>
            </div>
          </div>
          <div>
            <h4 className="font-display text-lg mb-4">Hours</h4>
            <div className="flex flex-col gap-2 font-body text-sm text-cream/70">
              <span>24/7 Emergency Care</span>
              <span>Mon–Fri: 8AM – 8PM</span>
              <span>Weekends: 9AM – 5PM</span>
            </div>
          </div>
        </div>
        <div className="border-t border-cream/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-cream/50">© 2026 Bloom Maternity. All rights reserved.</p>
          <div className="flex items-center gap-1 font-body text-xs text-cream/50">
            Made with <Heart size={12} className="text-primary mx-1" /> for mothers everywhere
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
