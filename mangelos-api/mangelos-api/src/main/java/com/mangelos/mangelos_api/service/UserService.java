package com.mangelos.mangelos_api.service;

import com.mangelos.mangelos_api.model.User;
import com.mangelos.mangelos_api.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder; // Importar PasswordEncoder
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder; // Inyectar el encriptador

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }

    public Optional<User> getUserByEmail(String email) {
        return Optional.ofNullable(userRepository.findByEmail(email)); // findByEmail puede devolver null
    }

    /**
     * Guarda un nuevo usuario, encriptando su contraseña.
     * @param user El usuario a crear.
     * @return El usuario guardado.
     */
    public User createUser(User user) {
        // Encriptar contraseña antes de guardar
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }

    /**
     * Actualiza un usuario existente. Encripta la contraseña si se proporciona una nueva.
     * @param id El ID del usuario a actualizar.
     * @param userDetails Los nuevos detalles del usuario.
     * @return Un Optional con el usuario actualizado, o vacío si el ID no existe.
     */
    public Optional<User> updateUser(Long id, User userDetails) {
        return userRepository.findById(id)
                .map(existingUser -> {
                    existingUser.setNombre(userDetails.getNombre());
                    existingUser.setEmail(userDetails.getEmail());
                    existingUser.setRol(userDetails.getRol());
                    existingUser.setEstado(userDetails.getEstado());

                    // Actualizar y encriptar contraseña solo si se proporciona una nueva y no está vacía
                    if (userDetails.getPassword() != null && !userDetails.getPassword().isEmpty()) {
                        existingUser.setPassword(passwordEncoder.encode(userDetails.getPassword()));
                    }

                    return userRepository.save(existingUser);
                });
    }

    /**
     * Elimina un usuario por su ID.
     * @param id El ID del usuario a eliminar.
     * @return true si se eliminó, false si el usuario no existía.
     */
    public boolean deleteUser(Long id) {
        if (userRepository.existsById(id)) {
            userRepository.deleteById(id);
            return true;
        }
        return false; // No se encontró el usuario a eliminar
    }
}