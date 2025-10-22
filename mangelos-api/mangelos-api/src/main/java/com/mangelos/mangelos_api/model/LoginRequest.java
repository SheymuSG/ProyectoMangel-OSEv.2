package com.mangelos.mangelos_api.model;

import lombok.Data;

@Data // Lombok crea los getters y setters
public class LoginRequest {
    private String email;
    private String password;
}