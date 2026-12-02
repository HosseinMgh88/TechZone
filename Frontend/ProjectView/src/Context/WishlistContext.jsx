import { createContext, useState, useEffect } from "react";

const WishlistContext = createContext();

function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(null);

  const getWishlist = async () => {
    const response = await fetch("http://localhost:5182/api/wishlistItems", {
      credentials: "include",
    });
    const data = await response.json();
    if (!response.ok) {
      return;
    }
    setWishlist(data);
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getWishlist();
  }, []);
  return (
    <WishlistContext.Provider value={{ wishlist, setWishlist, getWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}
export { WishlistContext, WishlistProvider };
