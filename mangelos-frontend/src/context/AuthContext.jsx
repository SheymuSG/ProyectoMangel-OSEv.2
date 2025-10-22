// Archivo: src/context/AuthContext.jsx
import { createContext, useState, useContext, useEffect } from 'react';
import { loginRequest } from '../api/auth';

// 1. Crear el Contexto
export const AuthContext = createContext();

// 2. Crear un hook 'useAuth' para consumir el contexto fácilmente
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe ser usado dentro de un AuthProvider");
  }
  return context;
};

// 3. Crear el Proveedor del Contexto (el componente que maneja la lógica)
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Almacena los datos del usuario logueado
  const [isAuthenticated, setIsAuthenticated] = useState(false); // true si está logueado
  const [loading, setLoading] = useState(true); // Para saber si estamos verificando la sesión

  // --- Función de Login ---
  const signin = async (userData) => {
    try {
      const res = await loginRequest(userData);
      // Si el login es exitoso (backend devuelve 200 OK)
      setUser(res.data);
      setIsAuthenticated(true);
      // Guardamos el usuario en localStorage para persistir la sesión
      localStorage.setItem('user', JSON.stringify(res.data));
      return true;
    } catch (error) {
      // Si el backend devuelve 401 (Unauthorized) u otro error
      console.error("Error en signin:", error);
      setIsAuthenticated(false);
      setUser(null);
      return false;
    }
  };

  // --- Función de Logout ---
  const logout = () => {
    localStorage.removeItem('user'); // Borra al usuario del storage
    setUser(null);
    setIsAuthenticated(false);
  };

  // --- Cargar sesión desde localStorage al iniciar la app ---
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    setLoading(false); // Terminamos de cargar
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      loading,
      signin,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};