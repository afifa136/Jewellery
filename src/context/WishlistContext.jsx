import { createContext, useContext, useState } from "react";


const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  const addToWishlist = (product) => {
  setWishlist((prev) => {
    if (prev.some((item) => Number(item.id) === Number(product.id))) {
      return prev;
    }
    return [...prev, product];
  });
};

const removeFromWishlist = (id) => {
  setWishlist((prev) =>
    prev.filter((item) => Number(item.id) !== Number(id))
  );
};

const isWishlisted = (id) => {
  return wishlist.some((item) => Number(item.id) === Number(id));
};



  return (
    <WishlistContext.Provider
      value={{ wishlist, addToWishlist, removeFromWishlist, isWishlisted }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);