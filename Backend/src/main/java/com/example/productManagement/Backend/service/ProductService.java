package com.example.productManagement.Backend.service;

import com.example.productManagement.Backend.model.Product;

import java.util.List;
import java.util.Optional;

public interface ProductService{
    List<Product> getALL();
    Product getById(long id);
    Product save(Product product);
    void deleteProduct(long id);
    void  updateProduct(long id,Product product);

}
