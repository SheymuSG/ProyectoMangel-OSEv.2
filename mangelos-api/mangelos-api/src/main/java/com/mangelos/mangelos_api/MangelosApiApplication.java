package com.mangelos.mangelos_api; // Make sure your package name is correct

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Info;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@OpenAPIDefinition(info = @Info(
    title = "Mangelos API",
    version = "1.0.0",
    description = "API REST para la gestión de la tienda Mangel`OS (Productos, Usuarios, Autenticación)"
))
public class MangelosApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(MangelosApiApplication.class, args);
    }

}