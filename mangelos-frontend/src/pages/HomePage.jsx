// src/pages/HomePage.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProductsRequest, deleteProductRequest } from '../api/products';
// Usa iconos SVG directamente o asegúrate de tener @heroicons/react
// import { PlusIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/20/solid';

// --- ¡IMPORTACIÓN CORRECTA! ---
import styles from './HomePage.module.css';

// Iconos SVG Inline (si no usas Heroicons)
const PlusIcon = (props) => ( <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}> <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /> </svg> );
const PencilSquareIcon = (props) => ( <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}> <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" /> </svg> );
const TrashIcon = (props) => ( <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}> <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /> </svg> );

// Componente Imagen (Usa estilos CSS Module)
const ProductImage = ({ src, alt }) => {
  const [imgSrc, setImgSrc] = useState(src || '/placeholder-image.svg');
  const [loadError, setLoadError] = useState(false);
  useEffect(() => { setImgSrc(src || '/placeholder-image.svg'); setLoadError(false); }, [src]);
  const handleImageError = () => { setLoadError(true); setImgSrc('/placeholder-image.svg'); };
  return (
    <div className={styles.imageContainer}>
      <img src={imgSrc} alt={alt || 'Producto'} className={styles.productImage} onError={handleImageError}/>
      {(loadError || !src) && <span className={styles.imagePlaceholder}>Imagen no disponible</span>}
    </div>
  );
};

function HomePage() {
 const [products, setProducts] = useState([]);
 const [searchTerm, setSearchTerm] = useState("");
 const [selectedCategory, setSelectedCategory] = useState("");
 const [loading, setLoading] = useState(true);

 useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      try {
        const response = await getProductsRequest();
        setProducts(response.data || []); // Add fallback
      } catch (error) { console.error("Error loading products:", error); }
      finally { setLoading(false); }
    }
    loadProducts();
  }, []);

 const handleDelete = async (id, name) => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar "${name}"?`)) {
      try {
        await deleteProductRequest(id);
        setProducts(prevProducts => prevProducts.filter(product => product.id !== id)); // Safer state update
      } catch (error) { console.error("Error deleting product:", error); }
    }
   };

 const categories = [...new Set(products.map(p => p.category).filter(Boolean))].sort();
 const filteredProducts = products.filter(product => {
   const nameMatch = product.name?.toLowerCase().includes(searchTerm.toLowerCase()) || false;
   const categoryMatch = selectedCategory ? product.category === selectedCategory : true;
   return nameMatch && categoryMatch;
 });

 if (loading) return <h1 className={styles.noResults}>Cargando productos...</h1>;

 // Mensaje si no hay productos iniciales
 if (!loading && products.length === 0) return (
     <div className={styles.noResults} style={{padding: '2rem', textAlign: 'center'}}>
         <h1 style={{fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem'}}>No hay productos registrados todavía.</h1>
         <Link to="/add-product" className={`${styles.buttonBase} ${styles.buttonPrimary}`}>
             <PlusIcon className="h-5 w-5 mr-2" /> Añadir el Primer Producto
         </Link>
     </div>
 );


 return (
   <div className={styles.container}>
     {/* Cabecera */}
     <div className={styles.pageHeader}>
       <h1 className={styles.pageTitle}>Catálogo de Productos</h1>
       <Link to="/add-product" className={`${styles.buttonBase} ${styles.buttonPrimary}`}>
         <PlusIcon className="h-5 w-5 mr-2" /> Añadir Producto
       </Link>
     </div>

     {/* Filtros */}
     <div className={styles.filtersContainer}>
         <input type="search" placeholder="Buscar por nombre..." className={styles.searchInput} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
         <select className={styles.selectInput} value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} >
            <option value="">Todas las categorías</option>
            {categories.map(category => (<option key={category} value={category}>{category}</option>))}
         </select>
     </div>

     {/* Mensaje Sin Resultados (solo si hay productos originales) */}
     {!loading && products.length > 0 && filteredProducts.length === 0 && (
       <div className={styles.noResults}>No se encontraron productos que coincidan.</div>
     )}

     {/* Grid de Productos */}
     <div className={styles.productGrid}>
       {filteredProducts.map(product => (
         <div key={product.id} className={styles.productCard}>
           <ProductImage src={product.imageUrl} alt={product.name} />
           <div className={styles.cardContent}>
             {product.category && ( <span className={styles.category}>{product.category}</span> )}
             <h3 className={styles.productName}> <Link to={`/edit-product/${product.id}`} title={product.name}>{product.name}</Link> </h3>
             <p className={styles.price}> ${product.price ? product.price.toLocaleString('es-CL') : 'N/A'} </p>
             <div className={styles.stockInfo}>
                 <span>Stock: {product.stock ?? 0}</span>
                 {(product.stock ?? 0) < 5 && ( <span className={styles.lowStockBadge}>Bajo</span> )}
             </div>
           </div>
           <div className={styles.cardActions}>
             <button onClick={() => handleDelete(product.id, product.name)} className={`${styles.buttonSmallBase} ${styles.buttonDangerSmall}`} title="Eliminar">
                <TrashIcon className="h-4 w-4 mr-1"/> Eliminar
             </button>
             <Link to={`/edit-product/${product.id}`} className={`${styles.buttonSmallBase} ${styles.buttonSecondarySmall}`} title="Editar">
                <PencilSquareIcon className="h-4 w-4 mr-1"/> Editar
             </Link>
           </div>
         </div>
       ))}
     </div>
   </div>
 );
}
export default HomePage;