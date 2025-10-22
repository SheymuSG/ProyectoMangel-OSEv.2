// src/pages/UserListPage.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getUsersRequest, deleteUserRequest } from '../api/users';
import { PlusIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/20/solid';

// IMPORTA TU ARCHIVO CSS AQUÍ
// Ejemplo: import './UserListPage.css'; 

function UserListPage() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [loading, setLoading] = useState(true);

  // Lógica de Carga de Usuarios
  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await getUsersRequest(); 
      setUsers(res.data);
    } catch (error) {
      console.error("Error al cargar los usuarios:", error);
    } finally {
      setLoading(false); 
    }
  };

  useEffect(() => {
    loadUsers(); 
  }, []); 

  // Lógica de Eliminación
  const handleDelete = async (id, name) => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar al usuario ${name}?`)) {
      try {
        await deleteUserRequest(id);
        setUsers(users.filter(user => (user._id || user.id) !== id)); 
      } catch (error) {
        console.error("Error al eliminar el usuario:", error);
        alert("Hubo un error al eliminar el usuario.");
      }
    }
  };

  // Lógica de Filtros
  const roles = [...new Set(users.map(u => u.rol).filter(Boolean))].sort();
  const filteredUsers = users.filter(user => {
    const matchesSearch = searchTerm === "" || 
                          user.nombre.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === "" || user.rol === selectedRole;
    return matchesSearch && matchesRole;
  });

  // Las variables de estilo Tailwind ya no son necesarias si usamos CSS puro.
  // Pero mantenemos las clases sencillas en el JSX para el CSS.

  return (
    <div className="page-container">
      {/* Cabecera */}
      <div className="header-flex">
        <h1 className="title">Gestión de Usuarios</h1>
        <Link to="/add-user" className="button-primary">
          <PlusIcon className="icon-mr" /> Añadir Usuario
        </Link>
      </div>

      {/* Filtros */}
      <div className="filter-flex">
        <input 
          type="search" 
          placeholder="Buscar por nombre o email..." 
          className="search-input" 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
        />
        <select 
          className="role-select" 
          value={selectedRole} 
          onChange={(e) => setSelectedRole(e.target.value)}
        >
          <option value="">Todos los roles</option>
          {roles.map(role => (<option key={role} value={role}>{role}</option>))}
        </select>
      </div>

      {/* Tabla */}
      <div className="user-table-container">
        <div className="table-wrapper">
          <table className="user-table">
            <thead>
              <tr className="table-header-row">
                <th className="table-header">Nombre</th>
                <th className="table-header desktop-only">Email</th>
                <th className="table-header large-screen-only">Rol</th>
                <th className="table-header centered">Estado</th>
                <th className="table-header actions-header">Acciones</th>
              </tr>
            </thead>
            <tbody className="table-body">
              
              {/* Carga y sin datos */}
              {loading && ( <tr><td colSpan={5} className="table-cell centered-large text-gray-500">Cargando usuarios...</td></tr> )}
              
              {!loading && filteredUsers.length === 0 && ( <tr><td colSpan={5} className="table-cell centered-large text-gray-500">No se encontraron usuarios.</td></tr> )}
              
              {/* Mapeo de Usuarios */}
              {!loading && filteredUsers.map((user) => (
                <tr key={user._id || user.id} className="table-row">
                
                  {/* Nombre */}
                  <td className="table-cell primary-text">{user.nombre}</td>
                  
                  {/* Email */}
                  <td className="table-cell secondary-text desktop-only">{user.email}</td>
                  
                  {/* Rol */}
                  <td className="table-cell secondary-text large-screen-only">{user.rol}</td>
                  
                  {/* Estado (Badge) */}
                  <td className="table-cell centered">
                    <span className={`status-badge ${ user.estado === 'activo' ? 'active' : 'inactive' }`}>
                      {user.estado || 'inactivo'}
                    </span>
                  </td>
                  
                  {/* Acciones (Botones alineados) */}
                  <td className="table-cell actions-cell">
                    <div className="actions-flex">
                        <Link to={`/edit-user/${user._id || user.id}`} className="action-button edit-button" title="Editar Usuario">
                          <PencilSquareIcon className="icon-small" />
                        </Link>
                        <button onClick={() => handleDelete(user._id || user.id, user.nombre)} className="action-button delete-button" title="Eliminar Usuario">
                          <TrashIcon className="icon-small" />
                        </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default UserListPage;