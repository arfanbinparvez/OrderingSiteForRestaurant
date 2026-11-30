function Cart({ cart, tableNumber, setTableNumber, increaseQty, decreaseQty, removeItem, totalPrice, placeOrder }) {
  return (
    <div className="cart">
      <h2>Your Order</h2>

      {cart.length === 0 ? (
        <div className="cart-empty">
          <p>Your order is empty</p>
          <p style={{ fontSize: "13px", color: "#b2bec3", marginTop: "6px" }}>
            Add items from the menu to get started
          </p>
        </div>
      ) : (
        <>
          <div className="order-form">
            <label htmlFor="tableNumber">Table Number</label>
            <input
              id="tableNumber"
              type="number"
              min="1"
              placeholder="e.g. 5"
              value={tableNumber}
              onChange={(e) => setTableNumber(e.target.value)}
            />
          </div>

          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>₹{item.price} x {item.quantity}</p>
              </div>
              <span className="price">₹{item.price * item.quantity}</span>
              <div className="cart-controls">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
                <button className="btn-danger" onClick={() => removeItem(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="order-total">
            <span>Total</span>
            <span>₹{totalPrice}</span>
          </div>

          <button className="place-order-btn btn-primary" onClick={placeOrder}>
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
