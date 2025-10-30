import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArtworkCard from "@/components/ArtworkCard";
import { ArrowRight, Palette, Users, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-gallery.jpg";
import artwork1 from "@/assets/artwork-1.jpg";
import artwork2 from "@/assets/artwork-2.jpg";
import artwork3 from "@/assets/artwork-3.jpg";
import artwork4 from "@/assets/artwork-4.jpg";

const Index = () => {
  const featuredArtworks = [
    {
      id: "1",
      title: "Abstract Dreams",
      artist: "Sophia Martinez",
      price: 45000,
      imageUrl: artwork1,
      likes: 234,
    },
    {
      id: "2",
      title: "Golden Horizon",
      artist: "Raj Kumar",
      price: 38000,
      imageUrl: artwork2,
      likes: 189,
    },
    {
      id: "3",
      title: "Geometric Soul",
      artist: "Elena Petrova",
      price: 52000,
      imageUrl: artwork3,
      likes: 312,
    },
    {
      id: "4",
      title: "Renaissance Revival",
      artist: "Marco Rossi",
      price: 67000,
      imageUrl: artwork4,
      likes: 421,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Art Gallery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-secondary/80" />
        </div>
        
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl space-y-6 text-primary-foreground">
            <h1 className="text-5xl md:text-7xl font-heading font-bold leading-tight animate-fade-in">
              Discover Masterpieces. Support Artists.
            </h1>
            <p className="text-xl md:text-2xl opacity-95 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Explore curated collections from talented artists worldwide and own unique pieces that speak to your soul.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <Button asChild size="lg" variant="secondary" className="shadow-glow">
                <Link to="/gallery">
                  Explore Gallery <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Link to="/artists">Meet Artists</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <Palette className="h-12 w-12 mx-auto text-accent" />
              <h3 className="text-4xl font-heading font-bold text-foreground">500+</h3>
              <p className="text-muted-foreground">Unique Artworks</p>
            </div>
            <div className="space-y-2">
              <Users className="h-12 w-12 mx-auto text-secondary" />
              <h3 className="text-4xl font-heading font-bold text-foreground">150+</h3>
              <p className="text-muted-foreground">Talented Artists</p>
            </div>
            <div className="space-y-2">
              <TrendingUp className="h-12 w-12 mx-auto text-primary" />
              <h3 className="text-4xl font-heading font-bold text-foreground">2000+</h3>
              <p className="text-muted-foreground">Happy Collectors</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Artworks */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Featured Artworks
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Handpicked masterpieces from our most celebrated artists
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredArtworks.map((artwork) => (
              <ArtworkCard key={artwork.id} {...artwork} />
            ))}
          </div>

          <div className="text-center">
            <Button asChild size="lg" variant="default">
              <Link to="/gallery">
                View All Artworks <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-luxury">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6 text-primary-foreground">
            <h2 className="text-4xl md:text-5xl font-heading font-bold">
              Start Your Art Collection Today
            </h2>
            <p className="text-xl opacity-95">
              Join thousands of art enthusiasts who trust Artisan Gallery for authentic, high-quality artworks.
            </p>
            <Button asChild size="lg" variant="secondary" className="shadow-glow">
              <Link to="/gallery">
                Browse Collection <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
