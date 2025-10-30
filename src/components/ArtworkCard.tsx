import { Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { useLikes } from "@/contexts/LikesContext";

interface ArtworkCardProps {
  id: string;
  title: string;
  artist: string;
  price: number;
  imageUrl: string;
  likes?: number;
}

const ArtworkCard = ({ id, title, artist, price, imageUrl, likes = 0 }: ArtworkCardProps) => {
  const { isLiked, toggleLike } = useLikes();
  const isArtworkLiked = isLiked(id);

  const handleLike = () => {
    toggleLike(id);
    toast.success(
      isArtworkLiked ? "Removed from favorites ❤️" : "Added to favorites ❤️",
      {
        description: isArtworkLiked ? undefined : "View all your favorites in the Favorites page"
      }
    );
  };

  const handleAddToCart = () => {
    toast.success("Added to cart");
  };

  return (
    <Card className="group overflow-hidden border-border hover:shadow-elegant transition-smooth">
      <Link to={`/artwork/${id}`}>
        <div className="relative aspect-square overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
        </div>
      </Link>
      
      <div className="p-4 space-y-3">
        <Link to={`/artwork/${id}`}>
          <h3 className="font-heading font-semibold text-lg hover:text-primary transition-smooth line-clamp-1">
            {title}
          </h3>
        </Link>
        <p className="text-muted-foreground text-sm">by {artist}</p>
        
        <div className="flex items-center justify-between pt-2">
          <span className="text-xl font-semibold text-accent">₹{price.toLocaleString()}</span>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLike}
              className={isArtworkLiked ? "text-secondary" : ""}
            >
              <Heart className={`h-5 w-5 ${isArtworkLiked ? "fill-current" : ""}`} />
            </Button>
            <span className="text-sm text-muted-foreground">{likes}</span>
          </div>
        </div>
        
        <Button onClick={handleAddToCart} className="w-full" variant="default">
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
      </div>
    </Card>
  );
};

export default ArtworkCard;
