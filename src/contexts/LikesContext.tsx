import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface LikesContextType {
  likedArtworks: string[];
  toggleLike: (artworkId: string) => void;
  isLiked: (artworkId: string) => boolean;
}

const LikesContext = createContext<LikesContextType | undefined>(undefined);

export const LikesProvider = ({ children }: { children: ReactNode }) => {
  const [likedArtworks, setLikedArtworks] = useState<string[]>(() => {
    const saved = localStorage.getItem("likedArtworks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("likedArtworks", JSON.stringify(likedArtworks));
  }, [likedArtworks]);

  const toggleLike = (artworkId: string) => {
    setLikedArtworks((prev) =>
      prev.includes(artworkId)
        ? prev.filter((id) => id !== artworkId)
        : [...prev, artworkId]
    );
  };

  const isLiked = (artworkId: string) => likedArtworks.includes(artworkId);

  return (
    <LikesContext.Provider value={{ likedArtworks, toggleLike, isLiked }}>
      {children}
    </LikesContext.Provider>
  );
};

export const useLikes = () => {
  const context = useContext(LikesContext);
  if (!context) {
    throw new Error("useLikes must be used within LikesProvider");
  }
  return context;
};
