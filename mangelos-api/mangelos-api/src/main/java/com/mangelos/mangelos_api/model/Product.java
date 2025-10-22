package com.mangelos.mangelos_api.model;

import jakarta.persistence.*;
// --- NUEVOS IMPORTS PARA VALIDACIÓN ---
import jakarta.validation.constraints.NotBlank; // Para strings no vacíos
import jakarta.validation.constraints.NotNull;  // Para objetos no nulos (como Double, Integer)
import jakarta.validation.constraints.Positive; // Para números > 0
import jakarta.validation.constraints.PositiveOrZero; // Para números >= 0
import jakarta.validation.constraints.Size;    // Para limitar tamaño de strings
import jakarta.validation.constraints.Pattern; // Para URLs (opcional, más robusto)
// --- FIN NUEVOS IMPORTS ---
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "products")
@Data
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "El nombre del producto no puede estar vacío") // No null y no solo espacios
    @Size(min = 3, max = 100, message = "El nombre debe tener entre 3 y 100 caracteres")
    @Column(nullable = false)
    private String name;

    @Size(max = 500, message = "La descripción no puede exceder los 500 caracteres")
    private String description; // Opcional, solo validamos tamaño

    @NotNull(message = "El precio no puede ser nulo")
    @Positive(message = "El precio debe ser un valor positivo") // Mayor que 0
    @Column(nullable = false)
    private Double price;

    @NotNull(message = "El stock no puede ser nulo")
    @PositiveOrZero(message = "El stock no puede ser negativo") // Mayor o igual que 0
    @Column(nullable = false)
    private Integer stock;

    @Size(max = 50, message = "La categoría no puede exceder los 50 caracteres")
    private String category; // Opcional

    // Opcional: Validación más estricta para URL
    @Pattern(regexp = "^(https?|ftp)://[^\\s/$.?#].[^\\s]*$", message = "La URL de la imagen no es válida")
    @Size(max = 2048, message = "La URL de la imagen es demasiado larga")
    @Column(name = "image_url")
    private String imageUrl;

    // Status y creationDate no necesitan validación aquí, se manejan internamente
    private String status = "activo";

    @Column(name = "creation_date", updatable = false)
    private LocalDateTime creationDate;

    @PrePersist
    protected void onCreate() {
        this.creationDate = LocalDateTime.now();
    }
}