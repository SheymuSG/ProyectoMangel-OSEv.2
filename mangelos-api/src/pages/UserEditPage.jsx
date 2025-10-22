// Archivo: src/pages/UserEditPage.jsx
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { updateUserRequest, getUserRequest } from '../api/users';
import { useEffect, useState } from 'react';

function UserEditPage() {
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm();
  const navigate = useNavigate();
  const params = useParams();
  const [apiError, setApiError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      setLoading(true);
      if (params.id) {
        try {
          const response = await getUserRequest(params.id);
          const user = response.data;
          setValue('nombre', user.nombre);
          setValue('email', user.email);
          setValue('rol', user.rol);
          setValue('estado', user.estado);
        } catch (error) {
          console.error("Error cargando el usuario para editar:", error);
          setApiError("No se pudo cargar el usuario para editar.");
        } finally {
          setLoading(false);
        }
      } else {
         setLoading(false);
         setApiError("ID de usuario no válido.");
      }
    }
    loadUser();
  }, [params.id, setValue]);

  const onSubmit = handleSubmit(async (data) => {
    setApiError(null);
    try {
      const dataToUpdate = { ...data };
      if (!dataToUpdate.password) { // Do not send empty password
        delete dataToUpdate.password;
      }
      await updateUserRequest(params.id, dataToUpdate);
      navigate('/users'); // Redirect to user list
    } catch (error) {
      console.error("Error actualizando el usuario:", error);
      if (error.response?.data) {
          if (typeof error.response.data === 'object' && error.response.data.email) {
              setApiError(error.response.data.email);
          } else if (typeof error.response.data === 'string') {
              setApiError(error.response.data);
          } else {
              setApiError('Error al actualizar el usuario. Código: ' + error.response.status);
          }
      } else {
          setApiError('Error de red o el servidor no responde.');
      }
    }
  });

  // --- Styles ---
  const baseInputStyle = "w-full px-4 py-2 mt-1 text-white bg-gray-700 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200";
  const errorInputStyle = "border-red-500 ring-1 ring-red-500";
  const labelStyle = "block text-sm font-medium text-gray-300";
  const errorTextStyle = "text-red-400 text-xs mt-1";
  const buttonBlue = `w-full font-bold py-2.5 px-6 rounded-md transition duration-200 flex items-center justify-center shadow-md ${ isSubmitting ? 'bg-blue-400 cursor-not-allowed text-gray-200' : 'bg-blue-600 hover:bg-blue-700 text-white' }`;

  // Reemplazo: devolver JSX válido en lugar de comentarios
  if (loading) {
    return (
      <h1 className="text-center text-xl mt-10 text-white">Cargando usuario...</h1>
    );
  }

  if (apiError && !loading) {
    return (
      <div className="max-w-xl mx-auto bg-gray-800 p-6 rounded-md shadow-md border border-red-700 text-red-200 text-center">
        {apiError}
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto bg-gray-800 p-8 md:p-10 rounded-xl shadow-2xl border border-gray-700"> {/* max-w-xl */}
      <h1 className="text-2xl sm:text-3xl font-bold mb-8 text-white text-center">Editar Usuario</h1>

      {apiError && (
        <div className="mb-6 bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-md text-sm text-center">
          {apiError}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-6">
        {/* Name Field */}
        <div>
          <label htmlFor="nombre" className={labelStyle}>Nombre Completo</label>
          <input id="nombre" type="text" {...register("nombre", { required: "El nombre es obligatorio", minLength:{value:2, message:"Min 2 chars"}, maxLength:{value:100, message:"Max 100 chars"} })} className={`${baseInputStyle} ${errors.nombre ? errorInputStyle : ''}`} aria-invalid={errors.nombre ? "true" : "false"} />
          {errors.nombre && <span className={errorTextStyle} role="alert">{errors.nombre.message}</span>}
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className={labelStyle}>Email</label>
          <input id="email" type="email" {...register("email", { required: "El email es obligatorio", pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Formato inválido" }, maxLength:{value:100, message:"Max 100 chars"} })} className={`${baseInputStyle} ${errors.email ? errorInputStyle : ''}`} aria-invalid={errors.email ? "true" : "false"} />
          {errors.email && <span className={errorTextStyle} role="alert">{errors.email.message}</span>}
        </div>

        {/* Password Field (Optional) */}
        <div>
          <label htmlFor="password" className={labelStyle}>Nueva Contraseña (Opcional)</label>
          <input id="password" type="password" placeholder="Dejar en blanco para no cambiar" {...register("password", { minLength: { value: 6, message: "Mínimo 6 caracteres si se cambia" } })} className={`${baseInputStyle} ${errors.password ? errorInputStyle : ''}`} aria-invalid={errors.password ? "true" : "false"} />
          {errors.password && <span className={errorTextStyle} role="alert">{errors.password.message}</span>}
        </div>

        {/* Role Field */}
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

        {/* Status Field */}
        <div>
           <label htmlFor="estado" className={labelStyle}>Estado</label>
           <select id="estado" {...register("estado", { required: "Debe seleccionar un estado" })} className={`${baseInputStyle} ${errors.estado ? errorInputStyle : ''}`} aria-invalid={errors.estado ? "true" : "false"} >
             <option value="">Seleccione un estado...</option>
             <option value="activo">Activo</option>
             <option value="inactivo">Inactivo</option>
           </select>
           {errors.estado && <span className={errorTextStyle} role="alert">{errors.estado.message}</span>}
        </div>
        
        {/* Save Changes Button */}
        <div className="pt-6 flex justify-end">
          <button type="submit" disabled={isSubmitting} className={buttonBlue} >
             {isSubmitting ? ( <>{/* ... Spinner ... */} Guardando...</> ) : ( 'Guardar Cambios' )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default UserEditPage;