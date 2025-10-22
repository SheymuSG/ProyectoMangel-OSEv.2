package com.mangelos.mangelos_api.controller;

import com.mangelos.mangelos_api.model.LoginRequest;
import com.mangelos.mangelos_api.model.User;
import com.mangelos.mangelos_api.repository.UserRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder; 
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
@Tag(name = "Autenticación", description = "Endpoints para el inicio de sesión")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Operation(summary = "Iniciar sesión", description = "Valida las credenciales (email y contraseña) de un usuario. Devuelve los datos del usuario (sin contraseña) si son correctas.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Login exitoso", content = @Content(mediaType = "application/json", schema = @Schema(implementation = User.class))),
        @ApiResponse(responseCode = "401", description = "Credenciales incorrectas", content = @Content) 
    })
    @PostMapping("/login")
    public ResponseEntity<User> login(@RequestBody LoginRequest loginRequest) {
        
        System.out.println(">>> Intento de login recibido para: " + loginRequest.getEmail());
        System.out.println(">>> Password recibido del frontend: " + loginRequest.getPassword()); 

        User user = userRepository.findByEmail(loginRequest.getEmail());

        if (user != null) {
            System.out.println(">>> Hash de la BD para " + user.getEmail() + ": " + user.getPassword());
            
            boolean passwordMatches = passwordEncoder.matches(loginRequest.getPassword(), user.getPassword());
            System.out.println(">>> Resultado de passwordEncoder.matches(): " + passwordMatches); 

            if (passwordMatches) { // Usar la variable para claridad
                System.out.println(">>> LOGIN EXITOSO para: " + user.getEmail()); 
                user.setPassword(null); 
                return new ResponseEntity<>(user, HttpStatus.OK);
            } else {
                System.out.println(">>> LOGIN FALLIDO (Contraseña no coincide) para: " + loginRequest.getEmail()); 
                return new ResponseEntity<>(HttpStatus.UNAUTHORIZED); 
            }
        } else {
            System.out.println(">>> LOGIN FALLIDO (Usuario no encontrado) para: " + loginRequest.getEmail()); 
            return new ResponseEntity<>(HttpStatus.UNAUTHORIZED); 
        }
    }
}