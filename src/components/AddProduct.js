import React, { useState } from "react";
import ProductService from "../services/ProductService";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
    category: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const saveProduct = (e) => {
    e.preventDefault();
    ProductService.addProduct(product).then(() => navigate("/"));
  };

  return (
    <form onSubmit={saveProduct}>
      <h2>Add Product</h2>

      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="price" placeholder="Price" onChange={handleChange} />
      <input name="category" placeholder="Category" onChange={handleChange} />
      <input name="description" placeholder="Description" onChange={handleChange} />

      <button type="submit">Save</button>
    </form>
  );
}

export default AddProduct;
