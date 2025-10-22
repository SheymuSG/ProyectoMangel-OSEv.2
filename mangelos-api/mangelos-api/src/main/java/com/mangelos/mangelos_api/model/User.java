package com.mangelos.mangelos_api.model;

import jakarta.persistence.*;
// --- NUEVOS IMPORTS ---
import jakarta.validation.constraints.Email;    // Para formato de email
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
// --- FIN NUEVOS IMPORTS ---
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Data
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "El nombre no puede estar vacío")
    @Size(min = 2, max = 100, message = "El nombre debe tener entre 2 y 100 caracteres")
    @Column(nullable = false)
    private String nombre;

    @NotBlank(message = "El email no puede estar vacío")
    @Email(message = "El formato del email no es válido") // Valida formato email
    @Size(max = 100, message = "El email no puede exceder los 100 caracteres")
    @Column(nullable = false, unique = true)
    private String email;

    @NotBlank(message = "La contraseña no puede estar vacía")
    @Size(min = 6, message = "La contraseña debe tener al menos 6 caracteres") // Mínimo 6 caracteres
    // Nota: El tamaño máximo lo define el hash BCrypt (~60 chars), pero no lo validamos aquí
    @Column(nullable = false)
    private String password;

    @NotBlank(message = "El rol no puede estar vacío")
    // Podríamos añadir @Pattern si quisiéramos restringir a "cliente|vendedor|super-admin"
    @Column(nullable = false)
    private String rol = "cliente";

    @NotBlank(message = "El estado no puede estar vacío")
    // Podríamos añadir @Pattern si quisiéramos restringir a "activo|inactivo"
    @Column(nullable = false)
    private String estado = "activo";

    @Column(name = "creation_date", updatable = false)
    private LocalDateTime creationDate;

    @PrePersist
    protected void onCreate() {
        this.creationDate = LocalDateTime.now();
    }
}