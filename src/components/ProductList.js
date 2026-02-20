import React, { useEffect, useState } from "react";
import ProductService from "../services/ProductService";
import { useNavigate } from "react-router-dom";

function ProductList() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
  ProductService.getAllProducts()
    .then(res => setProducts(res.data || []))
    .catch(err => {
      console.error("API Error:", err);
      setProducts([]); // prevent crash
    });
}, []);

  const deleteProduct = (id) => {
    ProductService.deleteProduct(id)
      .then(() => {
        setProducts(products.filter(p => p.id !== id));
      })
      .catch(err => console.error(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Product List</h2>
      <button onClick={() => navigate("/add")}>Add Product</button>

      <table border="1" width="100%" style={{ marginTop: "10px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {(products || []).map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>{p.category}</td>
              <td>{p.description}</td>
              <td>
                <button onClick={() => navigate(`/update/${p.id}`)}>Edit</button>
                <button onClick={() => deleteProduct(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;
