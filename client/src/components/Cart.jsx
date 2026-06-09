function Cart({ cart, increaseQty, decreaseQty, removeItem }) {
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <div>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
            </div>

            <div className="cart-buttons">
              <button onClick={() => decreaseQty(item.id)}>-</button>

              <span>{item.quantity}</span>

              <button onClick={() => increaseQty(item.id)}>+</button>
            </div>

            <button
              className="remove-btn"
              onClick={() => removeItem(item.id)}
            >
              Remove
            </button>
          </div>
        ))
      )}

      <h3 className="total">Total: ₹{totalPrice}</h3>
    </div>
  );
}

export default Cart;