package com.mangelos.mangelos_api.controller;

import com.mangelos.mangelos_api.model.Product;
import com.mangelos.mangelos_api.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid; // <-- IMPORT @Valid
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:5173")
@Tag(name = "Productos", description = "Endpoints para la gestión de productos del inventario")
public class ProductController {

    @Autowired
    private ProductService productService;

    @Operation(summary = "Obtener todos los productos", description = "Devuelve una lista completa de todos los productos registrados.")
    @ApiResponse(responseCode = "200", description = "Lista de productos obtenida con éxito", content = @Content(mediaType = "application/json", schema = @Schema(implementation = Product.class)))
    @GetMapping
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    @Operation(summary = "Obtener un producto por ID", description = "Busca y devuelve un producto específico utilizando su ID único.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Producto encontrado", content = @Content(mediaType = "application/json", schema = @Schema(implementation = Product.class))),
        @ApiResponse(responseCode = "404", description = "Producto no encontrado", content = @Content)
    })
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable("id") Long id) {
        Optional<Product> productOpt = productService.getProductById(id);
        return productOpt.map(ResponseEntity::ok)
                         .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @Operation(summary = "Crear un nuevo producto", description = "Registra un nuevo producto en la base de datos. Valida los datos de entrada.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Producto creado exitosamente", content = @Content(mediaType = "application/json", schema = @Schema(implementation = Product.class))),
        @ApiResponse(responseCode = "400", description = "Datos de entrada inválidos (ver cuerpo de la respuesta para detalles)", content = @Content),
        @ApiResponse(responseCode = "500", description = "Error interno del servidor", content = @Content)
    })
    @PostMapping
    public ResponseEntity<?> createProduct(@Valid @RequestBody Product product) { // <-- ADDED @Valid and changed to ResponseEntity<?>
        try {
            Product newProduct = productService.saveProduct(product);
            return new ResponseEntity<>(newProduct, HttpStatus.CREATED);
        } catch (Exception e) {
             // Consider logging the error e.g., using SLF4j logger
            return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Operation(summary = "Actualizar un producto existente", description = "Modifica los datos de un producto existente, identificado por su ID. Valida los datos de entrada.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Producto actualizado exitosamente", content = @Content(mediaType = "application/json", schema = @Schema(implementation = Product.class))),
        @ApiResponse(responseCode = "404", description = "Producto no encontrado", content = @Content),
        @ApiResponse(responseCode = "400", description = "Datos de entrada inválidos (ver cuerpo de la respuesta para detalles)", content = @Content),
        @ApiResponse(responseCode = "500", description = "Error interno del servidor", content = @Content)
    })
    @PutMapping("/{id}")
    public ResponseEntity<?> updateProduct(@PathVariable("id") Long id, @Valid @RequestBody Product productDetails) { // <-- ADDED @Valid and changed to ResponseEntity<?>
       Optional<Product> existingProductOpt = productService.getProductById(id);
       if (existingProductOpt.isEmpty()) {
           // Explicitly return Map or String for consistency with GlobalExceptionHandler if used
           return new ResponseEntity<>("{\"error\": \"Producto no encontrado\"}", HttpStatus.NOT_FOUND); 
       }
       
       try {
            Product existingProduct = existingProductOpt.get();
            // Actualizar campos
            existingProduct.setName(productDetails.getName());
            existingProduct.setDescription(productDetails.getDescription());
            existingProduct.setPrice(productDetails.getPrice());
            existingProduct.setStock(productDetails.getStock());
            existingProduct.setCategory(productDetails.getCategory());
            existingProduct.setImageUrl(productDetails.getImageUrl());
            // Status update remains commented out
            // existingProduct.setStatus(productDetails.getStatus());
            
            Product updatedProduct = productService.saveProduct(existingProduct); 
            return new ResponseEntity<>(updatedProduct, HttpStatus.OK);
       } catch (Exception e) {
           // Consider logging the error
           return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
       }
    }

    @Operation(summary = "Eliminar un producto por ID", description = "Elimina permanentemente un producto de la base de datos usando su ID.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "Producto eliminado exitosamente", content = @Content),
        @ApiResponse(responseCode = "404", description = "Producto no encontrado", content = @Content),
        @ApiResponse(responseCode = "500", description = "Error interno del servidor", content = @Content)
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<HttpStatus> deleteProduct(@PathVariable("id") Long id) {
        try {
             if (productService.getProductById(id).isEmpty()) {
                 return new ResponseEntity<>(HttpStatus.NOT_FOUND);
             }
            productService.deleteProduct(id);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } catch (Exception e) {
            // Consider logging the error
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}