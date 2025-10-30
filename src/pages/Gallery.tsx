import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArtworkCard from "@/components/ArtworkCard";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Card } from "@/components/ui/card";
import { SlidersHorizontal } from "lucide-react";
import artwork1 from "@/assets/artwork-1.jpg";
import artwork2 from "@/assets/artwork-2.jpg";
import artwork3 from "@/assets/artwork-3.jpg";
import artwork4 from "@/assets/artwork-4.jpg";

const Gallery = () => {
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  const artworks = [
    {
      id: "1",
      title: "Abstract Dreams",
      artist: "Sophia Martinez",
      price: 45000,
      imageUrl: artwork1,
      likes: 234,
      category: "abstract",
    },
    {
      id: "2",
      title: "Golden Horizon",
      artist: "Raj Kumar",
      price: 38000,
      imageUrl: artwork2,
      likes: 189,
      category: "landscape",
    },
    {
      id: "3",
      title: "Geometric Soul",
      artist: "Elena Petrova",
      price: 52000,
      imageUrl: artwork3,
      likes: 312,
      category: "modern",
    },
    {
      id: "4",
      title: "Renaissance Revival",
      artist: "Marco Rossi",
      price: 67000,
      imageUrl: artwork4,
      likes: 421,
      category: "portrait",
    },
    {
      id: "5",
      title: "Urban Symphony",
      artist: "Sophia Martinez",
      price: 41000,
      imageUrl: artwork1,
      likes: 156,
      category: "abstract",
    },
    {
      id: "6",
      title: "Sunset Dreams",
      artist: "Raj Kumar",
      price: 35000,
      imageUrl: artwork2,
      likes: 198,
      category: "landscape",
    },
  ];

  const filteredArtworks = artworks.filter(
    (artwork) =>
      (category === "all" || artwork.category === category) &&
      artwork.price >= priceRange[0] &&
      artwork.price <= priceRange[1]
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Art Gallery
          </h1>
          <p className="text-xl text-muted-foreground">
            Explore our curated collection of {filteredArtworks.length} masterpieces
          </p>
        </div>

        {/* Filters & Sort */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden"
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
            </Button>

            <div className="hidden md:flex gap-4 items-center flex-wrap">
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="abstract">Abstract</SelectItem>
                  <SelectItem value="landscape">Landscape</SelectItem>
                  <SelectItem value="portrait">Portrait</SelectItem>
                  <SelectItem value="modern">Modern</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex items-center gap-4 min-w-[250px]">
                <span className="text-sm font-medium whitespace-nowrap">Price Range:</span>
                <div className="flex-1">
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={100000}
                    step={1000}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>₹{priceRange[0].toLocaleString()}</span>
                    <span>₹{priceRange[1].toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <Card className="mt-4 p-4 space-y-4 md:hidden">
              <div>
                <label className="text-sm font-medium mb-2 block">Category</label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="abstract">Abstract</SelectItem>
                    <SelectItem value="landscape">Landscape</SelectItem>
                    <SelectItem value="portrait">Portrait</SelectItem>
                    <SelectItem value="modern">Modern</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Price Range</label>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={100000}
                  step={1000}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>₹{priceRange[0].toLocaleString()}</span>
                  <span>₹{priceRange[1].toLocaleString()}</span>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredArtworks.map((artwork) => (
            <ArtworkCard key={artwork.id} {...artwork} />
          ))}
        </div>

        {filteredArtworks.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-muted-foreground">
              No artworks found matching your filters. Try adjusting your search criteria.
            </p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Gallery;
