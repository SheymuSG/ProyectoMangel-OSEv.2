package com.mangelos.mangelos_api.repository;

import com.mangelos.mangelos_api.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

// Esto nos da gratis: findAll(), findById(), save(), deleteById(), etc.
public interface UserRepository extends JpaRepository<User, Long> {
    // Spring es lo suficientemente inteligente para crear esta función solo por el nombre:
    User findByEmail(String email);
}