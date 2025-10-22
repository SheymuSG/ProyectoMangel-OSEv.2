// src/App.jsx
import { Routes, Route, Link, useNavigate, NavLink, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import HomePage from './pages/HomePage';
import ProductFormPage from './pages/ProductFormPage';
import ProductEditPage from './pages/ProductEditPage';
import UserListPage from './pages/UserListPage';
import UserFormPage from './pages/UserFormPage';
import UserEditPage from './pages/UserEditPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ProtectedRoute from './components/ProtectedRoute';
import styles from './App.module.css'; // Importar CSS Module
import React from 'react';

function App() {
  const { isAuthenticated, logout, loading, user } = useAuth();
  const navigate = useNavigate();

  if (loading) return (
    <div style={{minHeight: '100vh', backgroundColor: '#111827', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <h1 style={{color: 'white', fontSize: '1.5rem', fontWeight: 600}}>Cargando Mangel`OS...</h1>
    </div>
  ); // Pantalla de carga simple
  
  const handleLogout = () => { logout(); navigate('/login'); };

  // Helper para NavLink (usa las clases nuevas)
  const getNavLinkClass = ({ isActive }) =>
    `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`;

  return (
    <div className={styles.appContainer}>
      {isAuthenticated && (
        <nav className={styles.navbar}>
          <div className={styles.navContent}>
            {/* Logo */}
            <Link to="/dashboard" className={styles.brandLink}> Mangel`OS Admin </Link>

            {/* Menú */}
            <div className={styles.navMenu}>
                <NavLink to="/dashboard" className={getNavLinkClass}>Dashboard</NavLink>
                <NavLink end to="/" className={getNavLinkClass}>Productos</NavLink>
                <NavLink to="/users" className={getNavLinkClass}>Usuarios</NavLink>
                {/* Saludo y Logout */}
                <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem', marginLeft: '1rem'}}> {/* Estilos inline para layout simple */}
                  <span className={styles.userInfo}>Hola, {user?.nombre || 'Admin'}</span>
                  <button onClick={handleLogout} className={`${styles.buttonBase} ${styles.buttonDanger}`} style={{fontSize: '0.75rem', padding: '0.25rem 0.75rem'}}>
                    Logout
                  </button>
                </div>
            </div>
          </div>
        </nav>
      )}
      
      {/* Contenido Principal */}
      <main className={styles.mainContent}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/" element={<HomePage />} />
            <Route path="/add-product" element={<ProductFormPage />} />
            <Route path="/edit-product/:id" element={<ProductEditPage />} />
            <Route path="/users" element={<UserListPage />} />
            <Route path="/add-user" element={<UserFormPage />} />
            <Route path="/edit-user/:id" element={<UserEditPage />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
           <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </main>
      
      {/* Footer */}
      <footer className={styles.footer}>
        Mangel`OS Admin Panel &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}

export default App;