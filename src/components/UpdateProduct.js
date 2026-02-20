import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProductService from "../services/ProductService";

function UpdateProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({});

  useEffect(() => {
    ProductService.getProductById(id).then(res => setProduct(res.data));
  }, [id]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const updateProduct = (e) => {
    e.preventDefault();
    ProductService.updateProduct(id, product).then(() => navigate("/"));
  };

  return (
    <form onSubmit={updateProduct}>
      <h2>Update Product</h2>

      <input name="name" value={product.name || ""} onChange={handleChange} />
      <input name="price" value={product.price || ""} onChange={handleChange} />
      <input name="category" value={product.category || ""} onChange={handleChange} />
      <input name="description" value={product.description || ""} onChange={handleChange} />

      <button type="submit">Update</button>
    </form>
  );
}

export default UpdateProduct;
