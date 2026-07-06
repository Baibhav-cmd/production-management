import axios from "axios";

const BASE_API_URL = "http://localhost:8080/product";

class ProductService {
  // Get all products
  fetchAllProducts = async () => {
    const response = await axios.get(`${BASE_API_URL}/`);
    return response.data;
  };

  // Get product by ID
  fetchProductById = async (productId) => {
    const response = await axios.get(`${BASE_API_URL}/${productId}`);
    return response.data;
  };

  // Create a new product
  postProduct = async (product) => {
    const response = await axios.post(`${BASE_API_URL}/save`, product);
    return response.data;
  };

  // Delete a product
  deleteProduct = async (productId) => {
    const response = await axios.delete(`${BASE_API_URL}/${productId}`);
    return response.data;
  };

  // Update a product
  updateProduct = async (productId, product) => {
    const response = await axios.put(
      `${BASE_API_URL}/edit/${productId}`,
      product,
    );
    return response.data;
  };
}

export default new ProductService();
