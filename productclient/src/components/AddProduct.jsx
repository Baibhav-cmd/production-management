import React, { useState } from "react";
import {
  Box,
  Button,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import ApiService from "../Service/ApiService";
import { useMutation } from "@tanstack/react-query";

const AddProduct = () => {
  const [product, setProduct] = useState({
    productName: "",
    description: "",
    price: "",
    status: "",
  });
  const mutation = useMutation({
    mutationFn: ApiService.postProduct,

    onSuccess: (data) => {
      alert("Product Added Successfully");
      console.log(data);
    },

    onError: (error) => {
      alert(error.message);
    },
  });
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    mutation.mutate(product);
    setProduct({
      productName: "",
      description: "",
      price: "",
      status: "",
    });
  };
  const handleReset = () => {
    setProduct({
      productName: "",
      description: "",
      price: "",
      status: "",
    });
  };

  return (
    <Paper
      elevation={4}
      sx={{
        maxWidth: 500,
        margin: "40px auto",
        padding: 4,
      }}
    >
      <Typography variant="h5" align="center" gutterBottom>
        Add Product
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        display="flex"
        flexDirection="column"
        gap={2}
      >
        <TextField
          label="Product Name"
          name="productName"
          value={product.productName}
          onChange={handleChange}
          fullWidth
          required
        />

        <TextField
          label="Description"
          name="description"
          value={product.description}
          onChange={handleChange}
          multiline
          rows={3}
          fullWidth
          required
        />

        <TextField
          label="Price"
          name="price"
          type="number"
          value={product.price}
          onChange={handleChange}
          fullWidth
          required
        />

        <TextField
          select
          label="Status"
          name="status"
          value={product.status}
          onChange={handleChange}
          fullWidth
          required
        >
          <MenuItem value="Available">Available</MenuItem>
          <MenuItem value="Out of Stock">Out of Stock</MenuItem>
        </TextField>

        <Button type="submit" variant="contained" size="large">
          Save Product
        </Button>
        <Button type="Danger" variant="contained" size="large">
          Reset Product
        </Button>
      </Box>
    </Paper>
  );
};

export default AddProduct;
