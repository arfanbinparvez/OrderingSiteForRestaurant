import "./App.css";

import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FoodCard from "./components/FoodCard";
import Cart from "./components/Cart";
import Footer from "./components/Footer";

function App() {
  const [foods, setFoods] = useState([]);
  const [cart, setCart] = useState([]);

  // Fetch foods from backend
  useEffect(() => {
    fetch("https://lakeside-cafe-backend.onrender.com/api/foods")
      .then((res) => res.json())
      .then((data) => setFoods(data))
      .catch((error) => console.log(error));
  }, []);

  // Add To Cart
  const addToCart = (food) => {
    const existingItem = cart.find((item) => item.id === food.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...food, quantity: 1 }]);
    }
  };

  // Increase Quantity
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease Quantity
  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove Item
  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Place Order
  const placeOrder = async () => {
    const orderData = {
      items: cart,
      total: cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      )
    };

    try {
      const response = await fetch(
        "https://lakeside-cafe-backend.onrender.com/api/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(orderData)
        }
      );

      const data = await response.json();

      alert(
        `Order placed successfully!\nYour Token Number is: ${data.tokenNumber}`
      );

      setCart([]);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <Navbar cartCount={cart.length} />

      <Hero />

      <section className="menu">
        <h2>Popular Dishes</h2>

        <div className="food-container">
          {foods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              addToCart={addToCart}
            />
          ))}
        </div>
      </section>

      <Cart
        cart={cart}
        increaseQty={increaseQty}
        decreaseQty={decreaseQty}
        removeItem={removeItem}
      />

      {cart.length > 0 && (
        <div className="order-section">
          <button className="order-btn" onClick={placeOrder}>
            Place Order
          </button>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default App;
