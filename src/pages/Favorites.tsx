import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArtworkCard from "@/components/ArtworkCard";
import { useLikes } from "@/contexts/LikesContext";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import artwork1 from "@/assets/artwork-1.jpg";
import artwork2 from "@/assets/artwork-2.jpg";
import artwork3 from "@/assets/artwork-3.jpg";
import artwork4 from "@/assets/artwork-4.jpg";

const Favorites = () => {
  const { likedArtworks } = useLikes();

  const allArtworks = [
    { id: "1", title: "Ethereal Dreams", artist: "Sophia Martinez", price: 45000, imageUrl: artwork1, likes: 234 },
    { id: "2", title: "Desert Sunset", artist: "Raj Kumar", price: 38000, imageUrl: artwork2, likes: 187 },
    { id: "3", title: "Geometric Harmony", artist: "Elena Petrova", price: 56000, imageUrl: artwork3, likes: 312 },
    { id: "4", title: "Renaissance Revival", artist: "Marco Rossi", price: 72000, imageUrl: artwork4, likes: 423 },
    { id: "5", title: "Color Symphony", artist: "Sophia Martinez", price: 52000, imageUrl: artwork2, likes: 189 },
    { id: "6", title: "Monsoon Magic", artist: "Raj Kumar", price: 41000, imageUrl: artwork4, likes: 201 },
    { id: "7", title: "Minimalist Meditation", artist: "Elena Petrova", price: 49000, imageUrl: artwork1, likes: 178 },
    { id: "8", title: "Modern Mona Lisa", artist: "Marco Rossi", price: 85000, imageUrl: artwork3, likes: 512 },
  ];

  const favoriteArtworks = allArtworks.filter((artwork) =>
    likedArtworks.includes(artwork.id)
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="h-10 w-10 text-secondary fill-secondary" />
            <h1 className="text-4xl md:text-5xl font-heading font-bold">
              Your Favorites
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {favoriteArtworks.length > 0
              ? `You have ${favoriteArtworks.length} artwork${favoriteArtworks.length === 1 ? '' : 's'} in your favorites`
              : "You haven't liked any artworks yet"}
          </p>
        </div>

        {/* Favorites Grid */}
        {favoriteArtworks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favoriteArtworks.map((artwork) => (
              <ArtworkCard key={artwork.id} {...artwork} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Heart className="h-24 w-24 text-muted-foreground/20 mx-auto mb-6" />
            <h2 className="text-2xl font-heading font-semibold mb-4">
              No favorites yet
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Start exploring our gallery and click the heart icon on artworks you love to add them here!
            </p>
            <Button asChild size="lg">
              <Link to="/gallery">Explore Gallery</Link>
            </Button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Favorites;
