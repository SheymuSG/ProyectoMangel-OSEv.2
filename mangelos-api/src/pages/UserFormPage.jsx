// Archivo: src/pages/UserFormPage.jsx
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { createUserRequest } from '../api/users';
import { useState } from 'react';

function UserFormPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const navigate = useNavigate();
  const [apiError, setApiError] = useState(null);

  const onSubmit = handleSubmit(async (data) => {
    setApiError(null);
    try {
      await createUserRequest(data);
      navigate('/users');
    } catch (error) {
      console.error("Error creando el usuario:", error);
      if (error.response && error.response.data) {
          // Si el backend envía un mapa de errores (como el email duplicado)
          if (typeof error.response.data === 'object' && error.response.data.email) {
              setApiError(error.response.data.email);
          } else if (typeof error.response.data === 'string') {
              setApiError(error.response.data); // Mensaje genérico del backend
          } else {
              setApiError('Error al crear el usuario. Código: ' + error.response.status);
          }
      } else {
          setApiError('Error de red o el servidor no responde.');
      }
    }
  });

  // Estilos
  const baseInputStyle = "w-full px-4 py-2 mt-1 text-white bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200";
  const errorInputStyle = "border-red-500 ring-1 ring-red-500";
  const labelStyle = "block text-sm font-medium text-gray-300";
  const errorTextStyle = "text-red-400 text-xs mt-1";

  return (
    <div className="max-w-xl mx-auto bg-gray-800 p-8 md:p-10 rounded-xl shadow-2xl border border-gray-700">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-white text-center">Crear Nuevo Usuario</h1>
      
      {apiError && (
        <div className="mb-4 bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-md text-sm text-center">
          {apiError}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-5">

        <div>
          <label htmlFor="nombre" className={labelStyle}>Nombre Completo</label>
          <input id="nombre" type="text" placeholder="Nombre Apellido" {...register("nombre", { required: "El nombre es obligatorio", minLength: { value: 2, message: "Mínimo 2 caracteres" }, maxLength: { value: 100, message: "Máximo 100 caracteres" } })} className={`${baseInputStyle} ${errors.nombre ? errorInputStyle : ''}`} aria-invalid={errors.nombre ? "true" : "false"} />
          {errors.nombre && <span className={errorTextStyle} role="alert">{errors.nombre.message}</span>}
        </div>

        <div>
          <label htmlFor="email" className={labelStyle}>Email</label>
          <input id="email" type="email" placeholder="usuario@ejemplo.com" {...register("email", { required: "El email es obligatorio", pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Formato de email inválido" }, maxLength: { value: 100, message: "Máximo 100 caracteres" } })} className={`${baseInputStyle} ${errors.email ? errorInputStyle : ''}`} aria-invalid={errors.email ? "true" : "false"} />
          {errors.email && <span className={errorTextStyle} role="alert">{errors.email.message}</span>}
        </div>

        <div>
          <label htmlFor="password" className={labelStyle}>Contraseña</label>
          <input id="password" type="password" placeholder="Mínimo 6 caracteres" {...register("password", { required: "La contraseña es obligatoria", minLength: { value: 6, message: "La contraseña debe tener al menos 6 caracteres" } })} className={`${baseInputStyle} ${errors.password ? errorInputStyle : ''}`} aria-invalid={errors.password ? "true" : "false"} />
          {errors.password && <span className={errorTextStyle} role="alert">{errors.password.message}</span>}
        </div>

        <div>
          <label htmlFor="rol" className={labelStyle}>Rol</label>
          <select id="rol" {...register("rol", { required: "Debe seleccionar un rol" })} className={`${baseInputStyle} ${errors.rol ? errorInputStyle : ''}`} aria-invalid={errors.rol ? "true" : "false"} >
            <option value="">Seleccione un rol...</option>
            <option value="cliente">Cliente</option>
            <option value="vendedor">Vendedor</option>
            <option value="super-admin">Super Admin</option>
          </select>
          {errors.rol && <span className={errorTextStyle} role="alert">{errors.rol.message}</span>}
        </div>
        
        <div className="pt-4">
          <button type="submit" disabled={isSubmitting} className={`w-full font-bold py-2 px-4 rounded-md transition duration-200 flex items-center justify-center ${ isSubmitting ? 'bg-green-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 text-white' }`} >
             {isSubmitting ? ( <>{/* ... Spinner ... */} Creando...</> ) : ( 'Guardar Usuario' )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default UserFormPage;