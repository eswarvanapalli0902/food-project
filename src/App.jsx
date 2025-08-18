import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  async function fetchData() {
    try {
      const result = await fetch("https://dummyjson.com/recipes");
      const response = await result.json();
      setRecipes(response.recipes);
    } catch (error) {
      toast.error("Failed to fetch recipes");
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  function addToCart(product) {
    const exists = cart.find(item => item.id === product.id);
    if (exists) {
      toast.error(`${product.name} is already in the cart`);
    } else {
      setCart([...cart, product]);
      toast.success(`${product.name} added to the cart`);
      setShowCart(true); // Slide in cart after adding
    }
  }

  return (
    <div className="app">
      <ToastContainer />
      <header className="header">
        <h1>🍽️ Recipe Store</h1>
        <button className="cart-btn" onClick={() => setShowCart(!showCart)}>
          🛒 Cart ({cart.length})
        </button>
      </header>

      <div className="grid">
        {recipes.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h2>{item.name}</h2>
            <button onClick={() => addToCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>

      {/* Slide-In Cart Drawer */}
      <div className={`cart-drawer ${showCart ? "open" : ""}`}>
        <div className="cart-header">
          <h3>🛍️ Your Cart</h3>
          <button className="close-btn" onClick={() => setShowCart(false)}>✖</button>
        </div>
        {cart.length > 0 ? (
          cart.map((item) => (
            <div className="cart-popup-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <span>{item.name}</span>
            </div>
          ))
        ) : (
          <p>Cart is empty</p>
        )}
      </div>
    </div>
  );
}

export default App;
