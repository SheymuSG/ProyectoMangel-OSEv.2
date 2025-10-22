import axios from 'axios';

// --- ¡ASEGÚRATE DE QUE ESTA URL SEA CORRECTA! ---
const API_URL = 'http://localhost:8080/api/auth'; // ¿Es /api/auth?

// Función para el endpoint de login
// --- ¡ASEGÚRATE DE QUE SEA .post Y LA RUTA SEA /login! ---
export const loginRequest = (user) => axios.post(`${API_URL}/login`, user);