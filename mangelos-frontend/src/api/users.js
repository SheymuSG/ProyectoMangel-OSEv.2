// Archivo: src/api/users.js
import axios from 'axios';

// La URL base de nuestro backend
const API_URL = 'http://localhost:8080/api';

// --- Funciones del CRUD para Usuarios ---

// Obtener todos los usuarios
export const getUsersRequest = () => axios.get(`${API_URL}/users`);

// Obtener UN solo usuario
export const getUserRequest = (id) => axios.get(`${API_URL}/users/${id}`);

// Crear un usuario
export const createUserRequest = (user) => axios.post(`${API_URL}/users`, user);

// Actualizar (editar) un usuario
export const updateUserRequest = (id, user) => axios.put(`${API_URL}/users/${id}`, user);

// Eliminar un usuario
export const deleteUserRequest = (id) => axios.delete(`${API_URL}/users/${id}`);