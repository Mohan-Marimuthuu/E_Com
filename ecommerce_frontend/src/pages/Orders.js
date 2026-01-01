import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./pages.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // ✅ DEFINE fetchOrders BEFORE using it
  const fetchOrders = () => {
    fetch("http://127.0.0.1:8000/api/order/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unauthorized");
        }
        return res.json();
      })
      .then((data) => {
        setOrders(Array.isArray(data) ? data : []);
      })
      .catch(() => navigate("/login"));
  };

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    fetchOrders(); // ✅ Now ESLint is happy
  }, [token, navigate]);

 const cancelOrder = (id) => {
  fetch(`http://127.0.0.1:8000/api/order/${id}/cancel/`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }).then(res => {
    if (res.ok) {
      fetchOrders();
    } else {
      alert("Cannot cancel order");
    }
  });
};


  return (
    <div className="orders-page">
      <h2>Your Orders</h2>

      {orders.map(order => (
  <div className="order-card" key={order.id}>
    <p><b>Order ID:</b> {order.id}</p>
    <p><b>Total:</b> ₹{order.total}</p>
    <p><b>Status:</b> {order.status}</p>

    {order.status === "PLACED" && (
      <button
        className="cancel-btn"
        onClick={() => cancelOrder(order.id)}
      >
        ❌ Cancel Order
      </button>
    )}
  </div>
))}

          </div>
  );
}

export default Orders;
