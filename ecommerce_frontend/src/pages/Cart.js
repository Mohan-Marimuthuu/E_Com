import { useEffect, useState } from "react";
import CartItem from "../components/Cartitem";
import "./pages.css";

function Cart() {
  const [cart, setCart] = useState([]);


  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  const removeItem = id => {
    const updated = cart.filter(item => item.id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const placeOrder = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      return;
    }

    const response = await fetch("http://127.0.0.1:8000/api/order/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        products: cart, 
        total: cart.reduce((sum, item) => sum + item.price, 0)
      })
    });

    if (response.ok) {
      alert("Order placed successfully ✅");
      localStorage.removeItem("cart");
      setCart([]);
    } else {
      alert("Order failed ❌");
    }
  };

  return (
    <div className="container">
      <h2>Your Cart</h2>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map(item => (
        <CartItem key={item.id} item={item} removeItem={removeItem} />
      ))}

      {cart.length > 0 && (
        <button onClick={placeOrder} className="order-btn">
          Place Order
        </button>
      )}
    </div>
  );
}

export default Cart;
