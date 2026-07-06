package com.example.productManagement.Backend.controller;

import com.example.productManagement.Backend.model.Product;
import com.example.productManagement.Backend.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000") // Allows only this origin
@RestController
@RequiredArgsConstructor
@RequestMapping("/product")
public class ProductController {
    private final ProductService productService;
    // get all
    @GetMapping("/")
    public ResponseEntity<List<Product>> getall() {
        return ResponseEntity.status(HttpStatus.OK)
                .body(productService.getALL());
    }
    // getbyId
     @GetMapping("/{id}")
    public  ResponseEntity<Product>getById(@PathVariable long id){
        return ResponseEntity.status(HttpStatus.FOUND).body(productService.getById(id));
     }
     // save
     @PostMapping("/save")
    public  ResponseEntity<Product> saveProduct(@RequestBody  Product product){
        return ResponseEntity.status(HttpStatus.CREATED).body(productService.save(product));
     }
     // delete
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable long id)
    {
        productService.deleteProduct(id);
        return ResponseEntity.noContent().build();
    }
    // update product
    @PutMapping("/edit/{id}")
    public ResponseEntity<Void> updateProduct(@PathVariable long id,
                                              @RequestBody Product product) {

        productService.updateProduct(id, product);

        return ResponseEntity.ok().build();
    }
}
