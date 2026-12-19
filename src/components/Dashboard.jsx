import { useState,useEffect } from "react";
import Loader from "./Loader";
import Products from "./Products";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:8000/products");
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
    {loading ? (
      <Loader />
    ) : (
      <div>
        <h1>Welcome to your Dashboard!</h1>
        <Loader />
        <Products />
      </div>
    )}
    </>
  );
}


export default Dashboard;
