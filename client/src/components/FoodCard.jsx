import { useState } from "react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400&h=300&fit=crop";

function FoodCard({ food, addToCart }) {
  const [imageLoaded, setImageLoaded] = useState(true);
  const imageSrc = food.image || FALLBACK_IMAGE;

  return (
    <div className="food-card" style={{ position: "relative" }}>
      <img
        src={imageSrc}
        alt={food.name}
        loading="eager"
        onError={() => setImageLoaded(false)}
        onLoad={() => setImageLoaded(true)}
      />
      {!imageLoaded && (
        <div className="image-placeholder">
          <span>🍽️</span>
          <p>{food.name}</p>
        </div>
      )}
      <span className="category-badge">{food.category}</span>

      <div className="card-body">
        <p className="description">{food.description}</p>
        <h3>{food.name}</h3>
        <div className="price-row">
          <span className="price">₹{food.price}</span>
        </div>
      </div>

      <button onClick={() => addToCart(food)}>Add to Order</button>
    </div>
  );
}

export default FoodCard;
