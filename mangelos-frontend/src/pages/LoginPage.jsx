// Archivo: src/pages/LoginPage.jsx
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

function LoginPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const { signin, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [loginError, setLoginError] = useState(null);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard'); // Redirect if already logged in
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = handleSubmit(async (data) => {
    setLoginError(null);
    const success = await signin(data);
    if (!success) {
      setLoginError("Email o contraseña incorrectos.");
    }
    // No explicit navigation needed, useEffect handles it after state update
  });

  // Styles
  const baseInputStyle = "w-full px-4 py-2.5 mt-1 text-white bg-gray-700 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"; // py-2.5
  const errorInputStyle = "border-red-500 ring-1 ring-red-500";
  const labelStyle = "block text-sm font-medium text-gray-300";
  const errorTextStyle = "text-red-400 text-xs mt-1";
  const buttonIndigo = `w-full font-bold py-2.5 px-4 rounded-md transition duration-200 flex items-center justify-center shadow-md ${ isSubmitting ? 'bg-indigo-400 cursor-not-allowed text-gray-200' : 'bg-indigo-600 hover:bg-indigo-700 text-white' }`;

  return (
    // Centered form container
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)] px-4">
      <div className="max-w-md w-full bg-gray-800 p-8 sm:p-10 rounded-xl shadow-2xl border border-gray-700">
        <h1 className="text-2xl sm:text-3xl font-bold mb-8 text-white text-center">Iniciar Sesión</h1> {/* Increased mb-8 */}
        
        {/* Login Error Display */}
        {loginError && (
            <div className="mb-5 bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-md text-sm text-center">
                {loginError}
            </div>
        )}

        <form onSubmit={onSubmit} className="space-y-6"> {/* Increased space-y-6 */}

          {/* Email Field */}
          <div>
            <label htmlFor="email" className={labelStyle}>Email</label>
            <input 
              id="email" type="email" placeholder="usuario@ejemplo.com" 
              {...register("email", { required: "El email es obligatorio" })} 
              className={`${baseInputStyle} ${errors.email ? errorInputStyle : ''}`} 
              aria-invalid={errors.email ? "true" : "false"}
            />
            {errors.email && <span className={errorTextStyle} role="alert">{errors.email.message}</span>}
          </div>

          {/* Password Field */}
          <div>
            <label htmlFor="password" className={labelStyle}>Contraseña</label>
            <input 
              id="password" type="password" placeholder="••••••••" 
              {...register("password", { required: "La contraseña es obligatoria" })} 
              className={`${baseInputStyle} ${errors.password ? errorInputStyle : ''}`} 
              aria-invalid={errors.password ? "true" : "false"}
            />
            {errors.password && <span className={errorTextStyle} role="alert">{errors.password.message}</span>}
             {/* Optional: Add "Forgot Password?" link */}
             {/* <div className="text-right mt-1">
                <a href="#" className="text-xs text-indigo-400 hover:text-indigo-300">¿Olvidaste tu contraseña?</a>
             </div> */}
          </div>
          
          {/* Submit Button */}
          <div className="pt-2"> {/* Reduced pt-2 */}
            <button type="submit" disabled={isSubmitting} className={buttonIndigo} >
              {isSubmitting ? ( <>{/* ... Spinner ... */} Entrando...</> ) : ( 'Entrar' )}
            </button>
          </div>
        </form>
         {/* Optional: Link to register */}
         {/* <p className="mt-8 text-center text-sm text-gray-400">...</p> */}
      </div>
    </div>
  );
}

export default LoginPage;