import api from './api';

export interface Usuario {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
  rol: string;
  //activo: boolean; En caso de agregar estados de usuarios
  aprobado: boolean;
  fecha_creacion: string;
}

export const usuarioService = {
  async listar(): Promise<Usuario[]> {
    const { data } = await api.get<Usuario[]>('/usuarios');
    return data;
  },

  // Actualización de roles de usuario.
  async actualizarRol(id: number, rol: string): Promise<Usuario> {
    const { data } = await api.patch<Usuario>(`/usuarios/${id}/rol`, { rol });
    return data;
  },

  // Aprobación de cuenta.
  async aprobar(id: number): Promise<Usuario> {
    const { data } = await api.patch<Usuario>(`/usuarios/${id}/aprobar`);
    return data;
  },
};