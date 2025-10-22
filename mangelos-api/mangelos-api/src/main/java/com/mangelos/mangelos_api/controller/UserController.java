package com.mangelos.mangelos_api.controller;
import java.util.Map;
import com.mangelos.mangelos_api.model.User;
import com.mangelos.mangelos_api.service.UserService;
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
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
@Tag(name = "Usuarios", description = "Endpoints para la gestión de usuarios")
public class UserController {

    @Autowired
    private UserService userService;

    @Operation(summary = "Obtener todos los usuarios", description = "Devuelve una lista de todos los usuarios registrados (sin contraseñas).")
    @ApiResponse(responseCode = "200", description = "Lista de usuarios obtenida", content = @Content(mediaType = "application/json", schema = @Schema(implementation = User.class)))
    @GetMapping
    public List<User> getAllUsers() {
        List<User> users = userService.getAllUsers();
        users.forEach(user -> user.setPassword(null));
        return users;
    }

    @Operation(summary = "Obtener un usuario por ID", description = "Busca un usuario por su ID único (sin contraseña).")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Usuario encontrado", content = @Content(mediaType = "application/json", schema = @Schema(implementation = User.class))),
        @ApiResponse(responseCode = "404", description = "Usuario no encontrado", content = @Content)
    })
    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable("id") Long id) {
        Optional<User> userOpt = userService.getUserById(id);
        userOpt.ifPresent(user -> user.setPassword(null)); 
        return userOpt.map(ResponseEntity::ok)
                      .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @Operation(summary = "Crear un nuevo usuario", description = "Registra un nuevo usuario en el sistema, encriptando su contraseña. Valida los datos de entrada.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Usuario creado exitosamente", content = @Content(mediaType = "application/json", schema = @Schema(implementation = User.class))),
        @ApiResponse(responseCode = "400", description = "Datos de entrada inválidos (ej. email duplicado, ver cuerpo de la respuesta)", content = @Content),
        @ApiResponse(responseCode = "500", description = "Error interno del servidor", content = @Content)
    })
    @PostMapping
    public ResponseEntity<?> createUser(@Valid @RequestBody User user) { // <-- ADDED @Valid and changed to ResponseEntity<?>
        try {
            // Check if email already exists before attempting to create
            if (userService.getUserByEmail(user.getEmail()).isPresent()) {
                 Map<String, String> error = Map.of("email", "El email ya está registrado");
                 return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
            }
            User newUser = userService.createUser(user);
            newUser.setPassword(null); 
            return new ResponseEntity<>(newUser, HttpStatus.CREATED);
        } catch(Exception e) {
            // Consider logging the error
            return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR); 
        }
    }

    @Operation(summary = "Actualizar un usuario existente", description = "Modifica los datos de un usuario por su ID. Encripta la contraseña si se provee una nueva. Valida los datos.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Usuario actualizado", content = @Content(mediaType = "application/json", schema = @Schema(implementation = User.class))),
        @ApiResponse(responseCode = "404", description = "Usuario no encontrado", content = @Content),
        @ApiResponse(responseCode = "400", description = "Datos de entrada inválidos (ej. email duplicado, ver cuerpo de la respuesta)", content = @Content),
        @ApiResponse(responseCode = "500", description = "Error interno del servidor", content = @Content)
    })
    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(@PathVariable("id") Long id, @Valid @RequestBody User userDetails) { // <-- ADDED @Valid and changed to ResponseEntity<?>
        try {
            // Check if the new email belongs to another user
            Optional<User> userByEmail = userService.getUserByEmail(userDetails.getEmail());
            if (userByEmail.isPresent() && !userByEmail.get().getId().equals(id)) {
                 Map<String, String> error = Map.of("email", "El email ya está en uso por otro usuario");
                 return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
            }

            Optional<User> updatedUserOpt = userService.updateUser(id, userDetails);
            
            if (updatedUserOpt.isEmpty()) {
                // Return Map for consistency if using GlobalExceptionHandler
                return new ResponseEntity<>("{\"error\": \"Usuario no encontrado\"}", HttpStatus.NOT_FOUND); 
            }

            User updatedUser = updatedUserOpt.get();
            updatedUser.setPassword(null); 
            return new ResponseEntity<>(updatedUser, HttpStatus.OK);
        } catch (Exception e) {
             // Consider logging the error
            return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Operation(summary = "Eliminar un usuario por ID", description = "Elimina permanentemente un usuario del sistema.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "Usuario eliminado exitosamente", content = @Content),
        @ApiResponse(responseCode = "404", description = "Usuario no encontrado", content = @Content),
        @ApiResponse(responseCode = "500", description = "Error interno del servidor", content = @Content)
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<HttpStatus> deleteUser(@PathVariable("id") Long id) {
        boolean deleted = userService.deleteUser(id);
        if (deleted) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
}