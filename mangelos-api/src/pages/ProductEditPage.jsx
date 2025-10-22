// src/pages/ProductEditPage.jsx
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { updateProductRequest, getProductRequest } from '../api/products';
import styles from './Form.module.css'; // --- Importar estilos de formulario ---

function ProductEditPage() {
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm();
  const navigate = useNavigate();
  const params = useParams();
  const [apiError, setApiError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProduct() {
      setLoading(true);
      if (params.id) {
        try {
          const response = await getProductRequest(params.id);
          const product = response.data;
          // Pre-rellena el formulario
          setValue('name', product.name);
          setValue('description', product.description);
          setValue('price', product.price);
          setValue('stock', product.stock);
          setValue('category', product.category);
          setValue('imageUrl', product.imageUrl);
        } catch (error) {
          console.error("Error cargando el producto para editar:", error);
          setApiError("No se pudo cargar el producto para editar.");
        } finally {
           setLoading(false);
        }
      } else {
        setLoading(false);
        setApiError("ID de producto no válido.");
      }
    }
    loadProduct();
  }, [params.id, setValue, navigate]);

  const onSubmit = handleSubmit(async (data) => {
    setApiError(null);
    try {
      const productData = {
        ...data,
        price: parseFloat(data.price) || 0,
        stock: parseInt(data.stock, 10) || 0,
      };
      await updateProductRequest(params.id, productData);
      navigate('/'); 
    } catch (error) {
      console.error("Error actualizando el producto:", error);
      let errorMessage = 'Error al actualizar el producto. Inténtalo de nuevo.';
      if (error.response?.data) {
          if (typeof error.response.data === 'string') { errorMessage = error.response.data; }
          else if (typeof error.response.data === 'object') { errorMessage = Object.values(error.response.data).join('. '); }
      }
      setApiError(errorMessage);
    }
  });
  
  if (loading) return (
     <div style={{textAlign: 'center', marginTop: '2.5rem', fontSize: '1.125rem'}}>
        Cargando datos del producto...
    </div>
   );
  
  // No se puede renderizar el formulario si hay un error de carga
  if (apiError && loading) return (
      <div className={styles.apiError}>{apiError}</div>
  );

  return (
    <div className={styles.formContainer}>
      <h1 className={styles.formTitle}>Editar Producto</h1>
      
      {/* Muestra error de API si ocurre al guardar */}
      {apiError && !loading && ( // Muestra solo si no está cargando
        <div className={styles.apiError}>{apiError}</div>
      )}

      <form onSubmit={onSubmit} className={styles.form}>
        {/* Campo Nombre */}
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.formLabel}>Nombre del Producto</label>
          <input
            id="name" type="text"
            {...register("name", { required: "El nombre es obligatorio", minLength: { value: 3, message: "Mínimo 3 caracteres" }, maxLength: { value: 100, message: "Máximo 100 caracteres" } })}
            className={`${styles.inputBase} ${errors.name ? styles.inputError : ''}`}
            aria-invalid={errors.name ? "true" : "false"}
          />
          {errors.name && <span className={styles.errorText} role="alert">{errors.name.message}</span>}
        </div>

        {/* Campo Descripción */}
        <div className={styles.formGroup}>
          <label htmlFor="description" className={styles.formLabel}>Descripción</label>
          <textarea
            id="description" rows="4"
            {...register("description", { maxLength: { value: 500, message: "Máximo 500 caracteres" } })}
            className={`${styles.textarea} ${errors.description ? styles.inputError : ''}`}
          ></textarea>
          {errors.description && <span className={styles.errorText}>{errors.description.message}</span>}
        </div>
        
        {/* Grid para Precio y Stock */}
        <div className={styles.inputGrid}>
          <div className={styles.formGroup}>
            <label htmlFor="price" className={styles.formLabel}>Precio (CLP)</label>
            <div className={styles.inputGroup}>
              <div className={styles.inputAddon}>$</div>
              <input
                id="price" type="number" step="1"
                {...register("price", { required: "El precio es obligatorio", valueAsNumber: true, min: { value: 1, message: "El precio debe ser positivo" } })}
                className={`${styles.inputWithAddon} ${errors.price ? styles.inputError : ''}`}
                aria-invalid={errors.price ? "true" : "false"}
              />
            </div>
            {errors.price && <span className={styles.errorText} role="alert">{errors.price.message}</span>}
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="stock" className={styles.formLabel}>Stock Disponible</label>
            <input
              id="stock" type="number" step="1"
              {...register("stock", { required: "El stock es obligatorio", valueAsNumber: true, min: { value: 0, message: "El stock no puede ser negativo" } })}
              className={`${styles.inputBase} ${errors.stock ? styles.inputError : ''}`}
              aria-invalid={errors.stock ? "true" : "false"}
            />
            {errors.stock && <span className={styles.errorText} role="alert">{errors.stock.message}</span>}
          </div>
        </div>

        {/* Campo Categoría */}
        <div className={styles.formGroup}>
          <label htmlFor="category" className={styles.formLabel}>Categoría</label>
          <input
            id="category" type="text"
            {...register("category", { maxLength: { value: 50, message: "Máximo 50 caracteres" } })}
            className={`${styles.inputBase} ${errors.category ? styles.inputError : ''}`}
          />
           {errors.category && <span className={styles.errorText}>{errors.category.message}</span>}
        </div>

        {/* Campo Imagen URL */}
        <div className={styles.formGroup}>
          <label htmlFor="imageUrl" className={styles.formLabel}>URL de Imagen</label>
          <input
            id="imageUrl" type="url"
            {...register("imageUrl", { pattern: { value: /^(ftp|http|https):\/\/[^ "]+$/, message: "Introduce una URL válida (http://...)" }, maxLength: { value: 2048, message: "URL demasiado larga" } })}
            className={`${styles.inputBase} ${errors.imageUrl ? styles.inputError : ''}`}
            aria-invalid={errors.imageUrl ? "true" : "false"}
          />
          {errors.imageUrl && <span className={styles.errorText} role="alert">{errors.imageUrl.message}</span>}
        </div>

        {/* Botón Guardar Cambios */}
        <div className={styles.buttonContainer}>
          <button
            type="submit"
            disabled={isSubmitting}
            className={`${styles.button} ${styles.buttonPrimary}`} // Reutiliza el estilo primario
          >
            {isSubmitting ? (
              <>
                <div className={styles.spinner}></div>
                Guardando...
              </>
            ) : (
              'Guardar Cambios'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProductEditPage;