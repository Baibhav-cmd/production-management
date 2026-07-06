package com.example.productManagement.Backend.service;

import com.example.productManagement.Backend.model.Product;
import com.example.productManagement.Backend.repository.ProductRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService{
    private final ProductRepo productRepo;

    @Override
    public List<Product> getALL() {
        return  productRepo.findAll();
    }

    @Override
    public  Product getById(long id) {
        Product productById= productRepo.findById(id).orElseThrow(() -> new RuntimeException("profuct not found"));
        return null;
    }

    @Override
    public Product save(Product product) {
        return productRepo.save(product);
    }

    @Override
    public void deleteProduct(long id) {
       productRepo.deleteById(id);

    }

    @Override
    public void updateProduct(long id, Product product) {
Product extProduct=productRepo.findById(id).orElseThrow(()->new RuntimeException("product not found"));
   extProduct.setProductName(product.getProductName());
   extProduct.setDescription(product.getDescription());
   extProduct.setPrice(product.getPrice());
   extProduct.setStatus(product.getStatus());
    }
}
