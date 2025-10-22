// Archivo: src/api/products.js
import axios from 'axios';

// La URL base de nuestro backend. ¡Asegúrate que el puerto sea 8080!
const API_URL = 'http://localhost:8080/api';

// Función para obtener todos los productos
export const getProductsRequest = () => axios.get(`${API_URL}/products`);

// Función para crear un producto. Recibe los datos del formulario.
export const createProductRequest = (product) => axios.post(`${API_URL}/products`, product);

// ... (al final del archivo, después de createProductRequest) ...

// Función para obtener UN solo producto
export const getProductRequest = (id) => axios.get(`${API_URL}/products/${id}`);

// Función para actualizar (editar) un producto
export const updateProductRequest = (id, product) => axios.put(`${API_URL}/products/${id}`, product);

// Función para eliminar un producto
export const deleteProductRequest = (id) => axios.delete(`${API_URL}/products/${id}`);
