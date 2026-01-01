import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "./pages.css";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/products/${id}/`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  const addToCart = () => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
};


  return (
    <div className="details">
      <img src={product.image} alt={product.name} />
      <div>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <h3>₹ {product.price}</h3>
        <button onClick={addToCart}>Add to Cart</button>

      </div>
    </div>
  );
}

export default ProductDetails;
