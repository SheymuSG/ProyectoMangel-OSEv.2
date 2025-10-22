// src/pages/ProductFormPage.jsx
import React, { useState } from 'react'; // Importar React
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { createProductRequest } from '../api/products';
import styles from './Form.module.css'; // --- Importar estilos de formulario ---

function ProductFormPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const navigate = useNavigate();
  const [apiError, setApiError] = useState(null);

  const onSubmit = handleSubmit(async (data) => {
    setApiError(null);
    try {
      const productData = {
        ...data,
        price: parseFloat(data.price) || 0,
        stock: parseInt(data.stock, 10) || 0,
      };
      await createProductRequest(productData);
      navigate('/'); // Redirige a la lista de productos
    } catch (error) {
      console.error("Error creando el producto:", error);
      let errorMessage = 'Error al crear el producto. Inténtalo de nuevo.';
      if (error.response?.data) {
          if (typeof error.response.data === 'string') { errorMessage = error.response.data; }
          else if (typeof error.response.data === 'object') { errorMessage = Object.values(error.response.data).join('. '); }
      }
      setApiError(errorMessage);
    }
  });

  return (
    <div className={styles.formContainer}>
      <h1 className={styles.formTitle}>Añadir Nuevo Producto</h1>
      
      {apiError && ( <div className={styles.apiError}>{apiError}</div> )}

      <form onSubmit={onSubmit} className={styles.form}>

        {/* Campo Nombre */}
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.formLabel}>Nombre del Producto</label>
          <input
            id="name"
            type="text"
            placeholder="Ej: Teclado Mecánico RGB"
            {...register("name", { 
                required: "El nombre es obligatorio",
                minLength: { value: 3, message: "Mínimo 3 caracteres" },
                maxLength: { value: 100, message: "Máximo 100 caracteres" } 
            })}
            className={`${styles.inputBase} ${errors.name ? styles.inputError : ''}`}
            aria-invalid={errors.name ? "true" : "false"}
          />
          {errors.name && <span className={styles.errorText} role="alert">{errors.name.message}</span>}
        </div>

        {/* Campo Descripción */}
        <div className={styles.formGroup}>
          <label htmlFor="description" className={styles.formLabel}>Descripción</label>
          <textarea
            id="description"
            rows="4"
            placeholder="Detalles del producto, características principales..."
            {...register("description", {
                maxLength: { value: 500, message: "Máximo 500 caracteres" }
            })}
            className={`${styles.textarea} ${errors.description ? styles.inputError : ''}`}
          ></textarea>
          {errors.description && <span className={styles.errorText}>{errors.description.message}</span>}
        </div>
        
        {/* Grid para Precio y Stock */}
        <div className={styles.inputGrid}>
          {/* Campo Precio */}
          <div className={styles.formGroup}>
            <label htmlFor="price" className={styles.formLabel}>Precio (CLP)</label>
            <div className={styles.inputGroup}>
              <div className={styles.inputAddon}>$</div>
              <input
                id="price"
                type="number"
                placeholder="25000"
                step="1"
                {...register("price", {
                  required: "El precio es obligatorio",
                  valueAsNumber: true,
                  min: { value: 1, message: "El precio debe ser positivo" }
                })}
                className={`${styles.inputWithAddon} ${errors.price ? styles.inputError : ''}`}
                aria-invalid={errors.price ? "true" : "false"}
              />
            </div>
            {errors.price && <span className={styles.errorText} role="alert">{errors.price.message}</span>}
          </div>

          {/* Campo Stock */}
          <div className={styles.formGroup}>
            <label htmlFor="stock" className={styles.formLabel}>Stock Disponible</label>
            <input
              id="stock"
              type="number"
              placeholder="0"
              step="1"
              {...register("stock", {
                required: "El stock es obligatorio",
                valueAsNumber: true,
                min: { value: 0, message: "El stock no puede ser negativo" }
              })}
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
            id="category"
            type="text"
            placeholder="Ej: Componentes PC, Periféricos, Audio"
            {...register("category", {
                 maxLength: { value: 50, message: "Máximo 50 caracteres" }
            })}
            className={`${styles.inputBase} ${errors.category ? styles.inputError : ''}`}
          />
           {errors.category && <span className={styles.errorText}>{errors.category.message}</span>}
        </div>

        {/* Campo Imagen URL */}
        <div className={styles.formGroup}>
          <label htmlFor="imageUrl" className={styles.formLabel}>URL de Imagen</label>
          <input
            id="imageUrl"
            type="url"
            placeholder="https://ejemplo.com/imagen.jpg"
            {...register("imageUrl", {
              pattern: {
                value: /^(ftp|http|https):\/\/[^ "]+$/, 
                message: "Introduce una URL válida (http://...)"
              },
               maxLength: { value: 2048, message: "URL demasiado larga" }
            })}
            className={`${styles.inputBase} ${errors.imageUrl ? styles.inputError : ''}`}
            aria-invalid={errors.imageUrl ? "true" : "false"}
          />
          {errors.imageUrl && <span className={styles.errorText} role="alert">{errors.imageUrl.message}</span>}
        </div>

        {/* Botón Guardar */}
        <div className={styles.buttonContainer}>
          <button
            type="submit"
            disabled={isSubmitting}
            className={`${styles.button} ${styles.buttonPrimary}`}
          >
            {isSubmitting ? (
              <>
                <div className={styles.spinner}></div>
                Guardando...
              </>
            ) : (
              'Guardar Producto'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProductFormPage;