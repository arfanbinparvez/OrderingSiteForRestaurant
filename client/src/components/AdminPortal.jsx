import { useEffect, useState } from "react";

const API = "http://localhost:5000";

function AdminPortal({ token }) {
  const [orders, setOrders] = useState([]);
  const [foods, setFoods] = useState([]);
  const [searchToken, setSearchToken] = useState("");
  const [orderByToken, setOrderByToken] = useState(null);

  // Food management state
  const [editFood, setEditFood] = useState(null);
  const [formFood, setFormFood] = useState({
    name: "",
    price: "",
    image: "",
    category: "Main",
    description: "",
    available: true,
  });
  const [foodError, setFoodError] = useState("");

  useEffect(() => {
    fetch(`${API}/api/orders`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.log(err));

    fetch(`${API}/api/foods`)
      .then((res) => res.json())
      .then((data) => setFoods(data))
      .catch((err) => console.log(err));
  }, [token]);

  const fetchByToken = async () => {
    try {
      const res = await fetch(`${API}/api/orders/token/${searchToken}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setOrderByToken(data);
      } else {
        setOrderByToken(null);
        alert("Order not found");
      }
    } catch (err) {
      console.log(err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await fetch(`${API}/api/orders/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      setOrders(
        orders.map((o) => (o.id === id ? { ...o, status } : o))
      );
    } catch (err) {
      console.log(err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormFood((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleAddFood = async (e) => {
    e.preventDefault();
    setFoodError("");
    try {
      const res = await fetch(`${API}/api/foods`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formFood.name,
          price: parseInt(formFood.price, 10),
          image: formFood.image || null,
          category: formFood.category,
          description: formFood.description || null,
          available: formFood.available,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFoodError(data.error || "Failed to add dish");
        return;
      }
      setFoods([...foods, data.food]);
      setFormFood({
        name: "",
        price: "",
        image: "",
        category: "Main",
        description: "",
        available: true,
      });
    } catch (err) {
      setFoodError("Failed to add dish");
    }
  };

  const handleUpdateFood = async (e) => {
    e.preventDefault();
    setFoodError("");
    try {
      const res = await fetch(`${API}/api/foods/${editFood.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formFood.name,
          price: parseInt(formFood.price, 10),
          image: formFood.image || null,
          category: formFood.category,
          description: formFood.description || null,
          available: formFood.available,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFoodError(data.error || "Failed to update dish");
        return;
      }
      setFoods(
        foods.map((f) => (f.id === editFood.id ? data.food : f))
      );
      setEditFood(null);
      setFormFood({
        name: "",
        price: "",
        image: "",
        category: "Main",
        description: "",
        available: true,
      });
    } catch (err) {
      setFoodError("Failed to update dish");
    }
  };

  const handleDeleteFood = async (id) => {
    if (!window.confirm("Are you sure you want to delete this dish?")) return;
    try {
      const res = await fetch(`${API}/api/foods/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        alert("Failed to delete dish");
        return;
      }
      setFoods(foods.filter((f) => f.id !== id));
    } catch (err) {
      alert("Failed to delete dish");
    }
  };

  const startEdit = (food) => {
    setEditFood(food);
    setFormFood({
      name: food.name,
      price: food.price,
      image: food.image || "",
      category: food.category || "Main",
      description: food.description || "",
      available: food.available,
    });
  };

  const cancelEdit = () => {
    setEditFood(null);
    setFormFood({
      name: "",
      price: "",
      image: "",
      category: "Main",
      description: "",
      available: true,
    });
  };

  return (
    <div className="admin-portal">
      <header className="admin-header">
        <h1>Admin Portal</h1>
        <button
          className="btn-secondary"
          onClick={() => {
            localStorage.removeItem("admin_token");
            window.location.reload();
          }}
        >
          Logout
        </button>
      </header>

      <div className="admin-content">
        <section className="foods-manage">
          <h2>Manage Menu</h2>
          {editFood ? (
            <div className="food-form">
              <h3>Edit Dish</h3>
              {foodError && <div className="auth-error">{foodError}</div>}
              <form onSubmit={handleUpdateFood}>
                <div className="form-group">
                  <label>Dish Name</label>
                  <input
                    name="name"
                    value={formFood.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Price (₹)</label>
                  <input
                    name="price"
                    type="number"
                    value={formFood.price}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Image URL</label>
                  <input
                    name="image"
                    value={formFood.image}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select
                    name="category"
                    value={formFood.category}
                    onChange={handleInputChange}
                  >
                    <option value="Main">Main</option>
                    <option value="Beverage">Beverage</option>
                    <option value="Starter">Starter</option>
                    <option value="Dessert">Dessert</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    name="description"
                    value={formFood.description}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>
                    <input
                      name="available"
                      type="checkbox"
                      checked={formFood.available}
                      onChange={handleInputChange}
                    />
                    Available
                  </label>
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn-primary">
                    Update Dish
                  </button>
                  <button type="button" className="btn-secondary" onClick={cancelEdit}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="food-form">
              <h3>Add New Dish</h3>
              {foodError && <div className="auth-error">{foodError}</div>}
              <form onSubmit={handleAddFood}>
                <div className="form-group">
                  <label>Dish Name</label>
                  <input
                    name="name"
                    value={formFood.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Price (₹)</label>
                  <input
                    name="price"
                    type="number"
                    value={formFood.price}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Image URL</label>
                  <input
                    name="image"
                    value={formFood.image}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select
                    name="category"
                    value={formFood.category}
                    onChange={handleInputChange}
                  >
                    <option value="Main">Main</option>
                    <option value="Beverage">Beverage</option>
                    <option value="Starter">Starter</option>
                    <option value="Dessert">Dessert</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    name="description"
                    value={formFood.description}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>
                    <input
                      name="available"
                      type="checkbox"
                      checked={formFood.available}
                      onChange={handleInputChange}
                    />
                    Available
                  </label>
                </div>
                <button type="submit" className="btn-primary">
                  Add Dish
                </button>
              </form>
            </div>
          )}

          <h3>Current Menu</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Available</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {foods.map((f) => (
                  <tr key={f.id}>
                    <td>{f.name}</td>
                    <td>{f.category}</td>
                    <td>₹{f.price}</td>
                    <td>
                      <span className={`badge ${f.available ? "ready" : "pending"}`}>
                        {f.available ? "Yes" : "No"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn-secondary"
                        onClick={() => startEdit(f)}
                        style={{ padding: "6px 10px", fontSize: "13px" }}
                      >
                        Edit
                      </button>
                      <button
                        className="btn-danger"
                        onClick={() => handleDeleteFood(f.id)}
                        style={{ padding: "6px 10px", fontSize: "13px", marginLeft: "6px" }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {foods.length === 0 && (
                  <tr>
                    <td colSpan="5" className="empty-row">No dishes yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="orders-list">
          <h2>All Orders</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Token</th>
                  <th>Table</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Time</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td>#{o.token_number}</td>
                    <td>Table {o.table_number}</td>
                    <td>
                      {o.items
                        .map((i) => `${i.name} x${i.quantity}`)
                        .join(", ")}
                    </td>
                    <td>₹{o.total}</td>
                    <td>
                      <span className={`badge ${o.status}`}>{o.status}</span>
                    </td>
                    <td>{new Date(o.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</td>
                    <td>
                      <select
                        value={o.status}
                        onChange={(e) => updateStatus(o.id, e.target.value)}
                      >
                        <option value="pending">Pending</option>
                        <option value="preparing">Preparing</option>
                        <option value="ready">Ready</option>
                        <option value="served">Served</option>
                      </select>
                    </td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr>
                    <td colSpan="7" className="empty-row">No orders yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="token-search">
          <h2>View Order by Token</h2>
          <div className="search-box">
            <input
              type="number"
              placeholder="Enter token number"
              value={searchToken}
              onChange={(e) => setSearchToken(e.target.value)}
            />
            <button className="btn-primary" onClick={fetchByToken}>
              Search
            </button>
          </div>
          {orderByToken && (
            <div className="token-result">
              <h3>Order #{orderByToken.token_number}</h3>
              <p><strong>Table:</strong> {orderByToken.table_number}</p>
              <p><strong>Total:</strong> ₹{orderByToken.total}</p>
              <p><strong>Status:</strong> {orderByToken.status}</p>
              <p><strong>Items:</strong></p>
              <ul>
                {orderByToken.items.map((i) => (
                  <li key={i.name}>{i.name} x{i.quantity}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default AdminPortal;
