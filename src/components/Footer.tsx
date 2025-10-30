import { Instagram, Facebook, Twitter, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-heading font-bold">Artisan Gallery</h3>
            <p className="text-sm opacity-90">
              Discover masterpieces, support artists, and own unique art pieces from around the world.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="/gallery" className="hover:text-accent transition-smooth">Browse Gallery</a></li>
              <li><a href="/artists" className="hover:text-accent transition-smooth">Meet Artists</a></li>
              <li><a href="/about" className="hover:text-accent transition-smooth">About Us</a></li>
              <li><a href="/contact" className="hover:text-accent transition-smooth">Contact</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Support</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="#" className="hover:text-accent transition-smooth">FAQ</a></li>
              <li><a href="#" className="hover:text-accent transition-smooth">Shipping Info</a></li>
              <li><a href="#" className="hover:text-accent transition-smooth">Returns</a></li>
              <li><a href="#" className="hover:text-accent transition-smooth">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Stay Updated</h4>
            <p className="text-sm opacity-90">Subscribe to our newsletter for new arrivals and exclusive offers.</p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-primary-foreground/10 border-primary-foreground/20"
              />
              <Button variant="secondary" size="icon">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Social & Copyright */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm opacity-75">
            © {new Date().getFullYear()} Artisan Gallery. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Button variant="ghost" size="icon" className="hover:text-accent transition-smooth">
              <Instagram className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:text-accent transition-smooth">
              <Facebook className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:text-accent transition-smooth">
              <Twitter className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
