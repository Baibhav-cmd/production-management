import React from "react";
import ApiService from "../Service/ApiService";
import { useMutation, useQuery } from "@tanstack/react-query";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Button,
} from "@mui/material";

const Products = () => {
  const { isLoading, error, isError, data } = useQuery({
    queryKey: ["products"],
    queryFn: ApiService.fetchAllProducts,
  });

  const mutation = useMutation({
    mutationFn: ApiService.deleteProduct,
    onSuccess: (id) => {
      alert("sucessfully delkete ");
    },
    onError: (error) => {
      alert(error.message);
    },
  });
  if (isLoading) return <Typography>Loading...</Typography>;

  if (isError) return <Typography color="error">{error.message}</Typography>;

  const handleDelete = (id) => {
    mutation.mutate(id);
  };

  return (
    <TableContainer
      component={Paper}
      sx={{ maxWidth: 900, margin: "30px auto" }}
    >
      <h1>Product List</h1>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>
              <strong>ID</strong>
            </TableCell>
            <TableCell>
              <strong>Product Name</strong>
            </TableCell>
            <TableCell>
              <strong>Description</strong>
            </TableCell>
            <TableCell>
              <strong>Price</strong>
            </TableCell>
            <TableCell>
              <strong>Status</strong>
            </TableCell>
            <TableCell>
              <strong>Actions</strong>
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {data?.map((product) => (
            <TableRow key={product.id}>
              <TableCell>{product.id}</TableCell>
              <TableCell>{product.productName}</TableCell>
              <TableCell>{product.description}</TableCell>
              <TableCell> {product.price}</TableCell>
              <TableCell>{product.status}</TableCell>
              <TableRow>
                <Button
                  onClick={() => {
                    handleDelete(product.id);
                  }}
                >
                  Delete
                </Button>
                <Button>Edit</Button>
              </TableRow>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default Products;
