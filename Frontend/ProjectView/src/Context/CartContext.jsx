import { createContext, useEffect, useState } from "react";

const CartContext = createContext();

function CartProvider({ children }) {
  const [cart, setCart] = useState(null);

  const getCart = async () => {
    const response = await fetch(
      "http://localhost:5182/api/cartItems",
      {
        credentials: "include",
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return;
    }

    setCart(data);
  };

  useEffect(() => {
  // eslint-disable-next-line react-hooks/set-state-in-effect
  getCart();
}, []);

  return (
    <CartContext.Provider value={{ cart, setCart, getCart }}>
      {children}
    </CartContext.Provider>
  );
}

export { CartContext, CartProvider };