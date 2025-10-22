// Archivo: src/components/ProtectedRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Asegúrate que la ruta sea correcta

function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return (
     <div className="min-h-screen bg-gray-900 flex items-center justify-center">
       <div className="w-12 h-12 border-4 border-dashed rounded-full animate-spin border-indigo-400"></div>
     </div>
   );

  if (!loading && !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />; // Renderiza la ruta hija si está autenticado
}

export default ProtectedRoute;