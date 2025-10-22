// Archivo: src/main/java/cl/mangelos/mangelosapi/repository/ProductRepository.java
package com.mangelos.mangelos_api.repository;

import com.mangelos.mangelos_api.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

// Con solo extender de JpaRepository, Spring nos regala métodos como:
// findAll() (obtener todos), findById(), save() (guardar/actualizar), deleteById(), etc.
public interface ProductRepository extends JpaRepository<Product, Long> {
}