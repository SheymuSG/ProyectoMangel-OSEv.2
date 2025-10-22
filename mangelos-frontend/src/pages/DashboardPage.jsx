// Archivo: src/pages/DashboardPage.jsx
import React, { useEffect, useState } from 'react';
import { getProductsRequest } from '../api/products';
import { getUsersRequest } from '../api/users';
import { Link } from 'react-router-dom';

// --- Iconos Eliminados ---

function DashboardPage() {
  const [productCount, setProductCount] = useState(0);
  const [userCount, setUserCount] = useState(0);
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect Corregido (sin cambios respecto al último)
  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      setLoading(true);
      try {
        const [productResponse, userResponse] = await Promise.all([ getProductsRequest(), getUsersRequest() ]);
        if (isMounted) {
            const products = productResponse.data || [];
            const users = userResponse.data || [];
            setProductCount(products.length);
            setUserCount(users.length);
            const lowStock = products.filter(product => (product.stock ?? 0) < 5);
            setLowStockProducts(lowStock);
        }
      } catch (error) { console.error("Error cargando datos del dashboard:", error); /* ... (manejo de error opcional) ... */ }
      finally { if (isMounted) setLoading(false); }
    }
    loadData();
    return () => { isMounted = false; }; // Cleanup
  }, []);

  // Loading state display
  if (loading) return (
     <div className="text-center mt-10 text-xl text-gray-400 flex justify-center items-center">
        <div className="w-8 h-8 border-4 border-dashed rounded-full animate-spin border-indigo-400 mr-3"></div>
        Cargando Dashboard...
    </div>
  ) // Sin punto y coma

  return (
    <div className="space-y-10">
      <h1 className="text-3xl lg:text-4xl font-bold text-white mb-8">Dashboard Administrativo</h1>

      {/* --- STAT BOXES (TEXTO MÁS GRANDE EN LG) --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Productos */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-700 border border-gray-600 p-6 rounded-lg shadow-lg text-white text-center transition duration-300 hover:border-blue-500">
            <h2 className="text-base lg:text-lg font-medium text-gray-400 uppercase tracking-wider mb-2">Total Productos</h2> {/* lg:text-lg */}
            <p className="text-4xl lg:text-6xl font-bold mb-3">{productCount}</p> {/* lg:text-6xl */}
            <Link to="/" className="text-blue-400 hover:text-blue-300 text-sm font-medium">Ver Productos &rarr;</Link>
        </div>
        {/* Total Usuarios */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-700 border border-gray-600 p-6 rounded-lg shadow-lg text-white text-center transition duration-300 hover:border-purple-500">
             <h2 className="text-base lg:text-lg font-medium text-gray-400 uppercase tracking-wider mb-2">Total Usuarios</h2>
             <p className="text-4xl lg:text-6xl font-bold mb-3">{userCount}</p> {/* lg:text-6xl */}
             <Link to="/users" className="text-purple-400 hover:text-purple-300 text-sm font-medium">Ver Usuarios &rarr;</Link>
        </div>
        {/* Productos Stock Bajo */}
        <div className={`border p-6 rounded-lg shadow-lg text-white text-center transition duration-300 ${lowStockProducts.length > 0 ? 'bg-gradient-to-br from-red-900/50 to-red-800/40 border-red-600 hover:border-red-400 animate-pulse' : 'bg-gradient-to-br from-gray-800 to-gray-700 border-gray-600'}`}>
           <h2 className="text-base lg:text-lg font-medium text-gray-400 uppercase tracking-wider mb-2">Productos Stock Bajo (&lt;5)</h2>
           <p className={`text-4xl lg:text-6xl font-bold mb-3 ${lowStockProducts.length > 0 ? 'text-yellow-400' : ''}`}>{lowStockProducts.length}</p> {/* lg:text-6xl */}
           {lowStockProducts.length > 0 ? (
              <Link to="/" className="text-red-400 hover:text-red-300 text-sm font-medium">Revisar Stock &rarr;</Link>
            ) : ( <p className="mt-1 text-sm text-gray-500">&nbsp;</p> )}
        </div>
      </div>
      {/* --- FIN STAT BOXES --- */}

      {/* Lista detallada de Productos con Stock Bajo */}
      {lowStockProducts.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl lg:text-2xl font-semibold mb-4 text-yellow-400">Alerta de Stock Crítico</h2> {/* lg:text-2xl */}
          <div className="bg-gray-800 shadow-lg rounded-lg overflow-hidden border border-gray-700">
            <ul className="divide-y divide-gray-700">
              {lowStockProducts.map(product => (
                <li key={product.id} className="px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center hover:bg-gray-700/50 transition duration-150 text-sm md:text-base">
                   <div className="mb-2 sm:mb-0">
                     <span className="font-medium text-white">{product.name}</span>
                     <span className="text-xs text-gray-400 block sm:inline sm:ml-4">(Categoría: {product.category || 'N/A'})</span>
                   </div>
                   <div className="flex items-center gap-x-4 w-full sm:w-auto justify-end">
                     <span className="font-semibold text-red-500 text-lg">Stock: {product.stock}</span>
                     <Link to={`/edit-product/${product.id}`} className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-medium transition duration-150">
                       Editar
                     </Link>
                   </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
      {/* Sección Accesos Rápidos eliminada */}
    </div>
  );
}

export default DashboardPage;