function CartDialog({
  isOpen,
  onClose,
  cart,
  subtotal,
  discount,
  totalPrice,
  couponCode,
  setCouponCode,
  applyCoupon,
  increaseQty,
  decreaseQty,
  removeItem,
  placeOrder,
}) {
  if (!isOpen) return null;

  return (
    <div className="cart-dialog-overlay" onClick={onClose}>
      <div className="cart-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="cart-dialog-header">
          <h2>Your Order</h2>
          <button className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="cart-dialog-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <p>Your order is empty</p>
              <p style={{ color: "#64748b", fontSize: "13px", marginTop: "6px" }}>
                Add items from the menu to get started
              </p>
            </div>
          ) : (
            <>
              <div className="table-section">
                <label>Table Number</label>
                <input
                  type="number"
                  min="1"
                  placeholder="Table #"
                  className="table-input"
                />
              </div>

              <div className="cart-items-list">
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <div className="cart-item-image">
                      {item.image ? (
                        <img src={item.image} alt={item.name} />
                      ) : (
                        <span>🍽️</span>
                      )}
                    </div>
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p>₹{item.price}</p>
                    </div>
                    <div className="cart-item-controls">
                      <button
                        className="qty-btn"
                        onClick={() => decreaseQty(item.id)}
                      >
                        −
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => increaseQty(item.id)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="remove-btn"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className="coupon-section">
                <label>Coupon Code</label>
                <div className="coupon-row">
                  <input
                    type="text"
                    placeholder="Enter coupon"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="coupon-input"
                  />
                  <button className="apply-coupon-btn" onClick={applyCoupon}>
                    Apply
                  </button>
                </div>
                {discount > 0 && (
                  <p className="discount-text">
                    Discount applied: -₹{discount}
                  </p>
                )}
              </div>

              <div className="order-total">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="order-total discount-row">
                  <span>Discount</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <div className="order-total final">
                <span>Total</span>
                <span>₹{totalPrice}</span>
              </div>

              <button className="place-order-btn" onClick={placeOrder}>
                Place Order
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default CartDialog;
