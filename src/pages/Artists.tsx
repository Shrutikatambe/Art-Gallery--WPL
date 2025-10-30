import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MapPin, Palette } from "lucide-react";
import artist1 from "@/assets/artist-1.jpg";
import artist2 from "@/assets/artist-2.jpg";

const Artists = () => {
  const artists = [
    {
      id: "1",
      name: "Sophia Martinez",
      style: "Abstract & Contemporary",
      location: "Barcelona, Spain",
      bio: "Award-winning abstract artist exploring emotions through vibrant colors and bold compositions.",
      imageUrl: artist1,
      artworksCount: 24,
    },
    {
      id: "2",
      name: "Raj Kumar",
      style: "Landscape & Nature",
      location: "Jaipur, India",
      bio: "Capturing the essence of Indian landscapes with a modern impressionist touch.",
      imageUrl: artist2,
      artworksCount: 31,
    },
    {
      id: "3",
      name: "Elena Petrova",
      style: "Modern & Geometric",
      location: "Moscow, Russia",
      bio: "Creating minimalist masterpieces that blend geometry with emotional depth.",
      imageUrl: artist1,
      artworksCount: 18,
    },
    {
      id: "4",
      name: "Marco Rossi",
      style: "Classical & Portrait",
      location: "Florence, Italy",
      bio: "Reviving classical techniques with contemporary subjects and storytelling.",
      imageUrl: artist2,
      artworksCount: 27,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Meet Our Artists
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover the talented creators behind our curated collection of masterpieces
          </p>
        </div>

        {/* Artists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {artists.map((artist) => (
            <Card key={artist.id} className="overflow-hidden hover:shadow-elegant transition-smooth group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={artist.imageUrl}
                  alt={artist.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-primary-foreground">
                  <h3 className="text-2xl font-heading font-bold mb-1">{artist.name}</h3>
                  <p className="text-sm opacity-90 flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {artist.location}
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Palette className="h-4 w-4" />
                  <span>{artist.style}</span>
                </div>
                
                <p className="text-sm text-foreground line-clamp-3">
                  {artist.bio}
                </p>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {artist.artworksCount} Artworks
                  </span>
                  <Button asChild variant="default">
                    <Link to={`/artist/${artist.id}`}>View Profile</Link>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Artists;
