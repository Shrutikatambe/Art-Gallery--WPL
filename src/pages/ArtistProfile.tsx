import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArtworkCard from "@/components/ArtworkCard";
import { Button } from "@/components/ui/button";
import { MapPin, Palette, Globe, Mail, Phone } from "lucide-react";
import { Card } from "@/components/ui/card";
import artist1 from "@/assets/artist-1.jpg";
import artist2 from "@/assets/artist-2.jpg";
import artwork1 from "@/assets/artwork-1.jpg";
import artwork2 from "@/assets/artwork-2.jpg";
import artwork3 from "@/assets/artwork-3.jpg";
import artwork4 from "@/assets/artwork-4.jpg";

const ArtistProfile = () => {
  const { id } = useParams();

  const artistsData: Record<string, any> = {
    "1": {
      name: "Sophia Martinez",
      style: "Abstract & Contemporary",
      location: "Barcelona, Spain",
      bio: "Award-winning abstract artist exploring emotions through vibrant colors and bold compositions.",
      fullBio: "Sophia Martinez is a celebrated abstract artist whose work has been featured in galleries across Europe and North America. With over 15 years of experience, she specializes in creating emotionally charged pieces that explore the human condition through vibrant colors and dynamic compositions. Her unique approach combines traditional painting techniques with modern abstract expressionism.",
      statement: "Art is the visual language of the soul. Through my work, I aim to create a dialogue between the viewer and their innermost emotions, using color and form as the medium of expression.",
      experience: [
        "MFA in Fine Arts, Barcelona Academy of Art (2008)",
        "Solo Exhibition at Museum of Contemporary Art, Barcelona (2019)",
        "Featured in Art Basel Miami (2020, 2022)",
        "Winner of European Art Prize (2021)"
      ],
      imageUrl: artist1,
      email: "sophia@artisangallery.com",
      phone: "+34 123 456 789",
      website: "www.sophiamartinez.art",
      socialMedia: {
        instagram: "@sophiamartinezart",
        twitter: "@smartinezart"
      }
    },
    "2": {
      name: "Raj Kumar",
      style: "Landscape & Nature",
      location: "Jaipur, India",
      bio: "Capturing the essence of Indian landscapes with a modern impressionist touch.",
      fullBio: "Raj Kumar brings the vibrant landscapes of India to life through his modern impressionist style. Born and raised in Jaipur, his work is deeply influenced by the rich colors and textures of Rajasthan. With a career spanning two decades, Raj has mastered the art of capturing fleeting moments of natural beauty.",
      statement: "Nature is the greatest artist, and I am merely its humble interpreter. My goal is to capture the soul of the landscape and share its beauty with the world.",
      experience: [
        "BFA in Painting, National Institute of Fine Arts, New Delhi (2003)",
        "Featured in National Geographic (2018)",
        "Solo Exhibition at India Art Fair (2020)",
        "Commissioned work for Taj Hotels Group (2021)"
      ],
      imageUrl: artist2,
      email: "raj@artisangallery.com",
      phone: "+91 98765 43210",
      website: "www.rajkumarart.in",
      socialMedia: {
        instagram: "@rajkumarartist",
        twitter: "@rajkumarart"
      }
    },
    "3": {
      name: "Elena Petrova",
      style: "Modern & Geometric",
      location: "Moscow, Russia",
      bio: "Creating minimalist masterpieces that blend geometry with emotional depth.",
      fullBio: "Elena Petrova is a pioneering force in modern geometric art. Her minimalist approach belies the profound emotional depth of her work. Based in Moscow, Elena's pieces have been exhibited internationally, earning acclaim for their precise execution and philosophical underpinnings.",
      statement: "In simplicity lies complexity. My geometric compositions are meditations on order, chaos, and the spaces between.",
      experience: [
        "MA in Contemporary Art, Moscow State University (2010)",
        "Winner of Russian Contemporary Art Award (2017)",
        "Exhibited at Hermitage Museum (2019)",
        "International residency at Tate Modern, London (2021)"
      ],
      imageUrl: artist1,
      email: "elena@artisangallery.com",
      phone: "+7 495 123 4567",
      website: "www.elenapetrova.art",
      socialMedia: {
        instagram: "@elenapetrova_art",
        twitter: "@epetrova_art"
      }
    },
    "4": {
      name: "Marco Rossi",
      style: "Classical & Portrait",
      location: "Florence, Italy",
      bio: "Reviving classical techniques with contemporary subjects and storytelling.",
      fullBio: "Marco Rossi bridges the gap between Renaissance mastery and contemporary narrative. Trained in the classical techniques of the Old Masters, Marco applies these time-honored methods to modern subjects, creating portraits that are both timeless and timely.",
      statement: "Every face tells a story. Through classical technique and contemporary vision, I aim to capture not just the appearance, but the essence of my subjects.",
      experience: [
        "Classical Training, Florence Academy of Art (2005-2009)",
        "Portrait commissions for European nobility",
        "Featured in Uffizi Gallery Contemporary Wing (2020)",
        "Teaching Master Classes at Florence Art School (2018-present)"
      ],
      imageUrl: artist2,
      email: "marco@artisangallery.com",
      phone: "+39 055 123 4567",
      website: "www.marcorossiart.it",
      socialMedia: {
        instagram: "@marcorossi_portraits",
        twitter: "@mrossi_art"
      }
    }
  };

  const artworksByArtist: Record<string, any[]> = {
    "1": [
      { id: "1", title: "Ethereal Dreams", artist: "Sophia Martinez", price: 45000, imageUrl: artwork1, likes: 234 },
      { id: "5", title: "Color Symphony", artist: "Sophia Martinez", price: 52000, imageUrl: artwork2, likes: 189 },
      { id: "9", title: "Abstract Emotions", artist: "Sophia Martinez", price: 48000, imageUrl: artwork3, likes: 256 }
    ],
    "2": [
      { id: "2", title: "Desert Sunset", artist: "Raj Kumar", price: 38000, imageUrl: artwork2, likes: 187 },
      { id: "6", title: "Monsoon Magic", artist: "Raj Kumar", price: 41000, imageUrl: artwork4, likes: 201 },
      { id: "10", title: "Himalayan Heights", artist: "Raj Kumar", price: 55000, imageUrl: artwork1, likes: 298 }
    ],
    "3": [
      { id: "3", title: "Geometric Harmony", artist: "Elena Petrova", price: 56000, imageUrl: artwork3, likes: 312 },
      { id: "7", title: "Minimalist Meditation", artist: "Elena Petrova", price: 49000, imageUrl: artwork1, likes: 178 },
      { id: "11", title: "Order & Chaos", artist: "Elena Petrova", price: 58000, imageUrl: artwork2, likes: 267 }
    ],
    "4": [
      { id: "4", title: "Renaissance Revival", artist: "Marco Rossi", price: 72000, imageUrl: artwork4, likes: 423 },
      { id: "8", title: "Modern Mona Lisa", artist: "Marco Rossi", price: 85000, imageUrl: artwork3, likes: 512 },
      { id: "12", title: "Portrait of Time", artist: "Marco Rossi", price: 68000, imageUrl: artwork1, likes: 389 }
    ]
  };

  const artist = artistsData[id || "1"];
  const artworks = artworksByArtist[id || "1"] || [];

  if (!artist) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-heading font-bold mb-4">Artist Not Found</h1>
          <Button asChild>
            <Link to="/artists">Back to Artists</Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <div className="relative h-[400px] overflow-hidden">
        <img
          src={artist.imageUrl}
          alt={artist.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 pb-12">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-primary-foreground mb-4">
              {artist.name}
            </h1>
            <div className="flex flex-wrap gap-4 text-primary-foreground/90">
              <div className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                <span className="text-lg">{artist.style}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                <span className="text-lg">{artist.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Biography */}
            <Card className="p-8">
              <h2 className="text-3xl font-heading font-bold mb-4">Biography</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                {artist.fullBio}
              </p>
            </Card>

            {/* Artist Statement */}
            <Card className="p-8 bg-gradient-soft">
              <h2 className="text-3xl font-heading font-bold mb-4">Artist Statement</h2>
              <p className="text-foreground text-lg leading-relaxed italic">
                "{artist.statement}"
              </p>
            </Card>

            {/* Experience */}
            <Card className="p-8">
              <h2 className="text-3xl font-heading font-bold mb-6">Experience & Recognition</h2>
              <ul className="space-y-3">
                {artist.experience.map((item: string, index: number) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-accent text-xl mt-1">•</span>
                    <span className="text-muted-foreground text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-heading font-bold mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-accent" />
                  <a href={`mailto:${artist.email}`} className="text-muted-foreground hover:text-primary transition-smooth">
                    {artist.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-accent" />
                  <span className="text-muted-foreground">{artist.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-accent" />
                  <a href={`https://${artist.website}`} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-smooth">
                    {artist.website}
                  </a>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-luxury">
              <h3 className="text-xl font-heading font-bold mb-4 text-primary-foreground">Social Media</h3>
              <div className="space-y-2">
                <p className="text-primary-foreground/90">Instagram: {artist.socialMedia.instagram}</p>
                <p className="text-primary-foreground/90">Twitter: {artist.socialMedia.twitter}</p>
              </div>
            </Card>

            <Button className="w-full" variant="default" size="lg">
              Commission Artwork
            </Button>
          </div>
        </div>

        {/* Artist's Artworks */}
        <div className="mt-16">
          <h2 className="text-4xl font-heading font-bold mb-8">Artworks by {artist.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {artworks.map((artwork) => (
              <ArtworkCard key={artwork.id} {...artwork} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ArtistProfile;
