// src/pages/UsuariosPage.tsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Select,
  MenuItem,
  Chip,
  Alert,
  CircularProgress,
  Box,
  Button
} from '@mui/material';
import { usuarioService, type Usuario } from '../services/usuariosService';

const ROLES_ASIGNABLES = [
  { valor: 'solicitante', etiqueta: 'Docente' },
  { valor: 'tecnico', etiqueta: 'Soporte técnico' },
  { valor: 'seguridad', etiqueta: 'Seguridad' },
  { valor: 'limpieza', etiqueta: 'Limpieza' },
  { valor: 'enfermeria', etiqueta: 'Enfermería' },
];

export function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [actualizandoId, setActualizandoId] = useState<number | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    cargarUsuarios();
  }, []);

  // Carga los usuarios desde el backend
  const cargarUsuarios = async () => {
    setCargando(true);
    try {
      const data = await usuarioService.listar();
      setUsuarios(data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'No se pudieron cargar los usuarios');
    } finally {
      setCargando(false);
    }
  };

  // Funcionalidad de cambiar roles de usuarios.
  const cambiarRol = async (id: number, nuevoRol: string) => {
    setActualizandoId(id);
    try {
      const actualizado = await usuarioService.actualizarRol(id, nuevoRol);
      // Actualiza solo esa fila en el estado local, sin recargar toda la tabla
      setUsuarios((prev) => prev.map((u) => (u.id === id ? actualizado : u)));
    } catch (err: any) {
      setError(err.response?.data?.error || 'No se pudo actualizar el rol');
    } finally {
      setActualizandoId(null);
    }
  };

  // Aprobar cuenta de usuario
  const aprobarUsuario = async (id: number) => {
    setActualizandoId(id);
    setError('');

    try {
      const actualizado = await usuarioService.aprobar(id);

      setUsuarios((prev) =>
        prev.map((u) => (u.id === id ? actualizado : u))
      );
    } catch (err: any) {
      setError(
        err.response?.data?.error ||
        'No se pudo aprobar al usuario'
      );
    } finally {
      setActualizandoId(null);
    }
  };

  if (cargando) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Gestión de usuarios
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nombre</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Rol actual</TableCell>
              <TableCell>Estado de cuenta</TableCell>
              <TableCell>Asignar rol</TableCell>
              <TableCell>Aprobación</TableCell>
              <TableCell>Ficha de usuario</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {usuarios.map((usuario) => (
              <TableRow key={usuario.id}>
                <TableCell>{usuario.nombre} {usuario.apellido}</TableCell>
                <TableCell>{usuario.email}</TableCell>
                <TableCell>
                  <Chip
                    label={
                      ROLES_ASIGNABLES.find(
                        (r) => r.valor === usuario.rol
                      )?.etiqueta || usuario.rol
                    }
                    color={
                      usuario.rol === 'administrador'
                        ? 'secondary'
                        : 'default'
                    }
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    label={usuario.aprobado ? 'Aprobado' : 'Pendiente'}
                    color={usuario.aprobado ? 'success' : 'warning'}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  {usuario.rol === 'administrador' ? (
                    <Typography variant="body2" color="text.secondary">
                      No modificable
                    </Typography>
                  ) : (
                    <Select
                      size="small"
                      value={usuario.rol}
                      disabled={actualizandoId === usuario.id}
                      onChange={(e) =>
                        cambiarRol(usuario.id, e.target.value)
                      }
                      sx={{ minWidth: 180 }}
                    >
                      {ROLES_ASIGNABLES.map((r) => (
                        <MenuItem key={r.valor} value={r.valor}>
                          {r.etiqueta}
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                </TableCell>
                <TableCell>
                  {usuario.rol === 'administrador' ? (
                    <Typography variant="body2" color="text.secondary">
                      No aplica
                    </Typography>
                  ) : usuario.aprobado ? (
                    <Chip
                      label="Cuenta habilitada"
                      color="success"
                      size="small"
                    />
                  ) : (
                    <Button
                      variant="contained"
                      color="success"
                      size="small"
                      disabled={actualizandoId === usuario.id}
                      onClick={() => aprobarUsuario(usuario.id)}
                    >
                      {actualizandoId === usuario.id
                        ? 'Procesando...'
                        : 'Aprobar'}
                    </Button>
                  )}
                </TableCell>
                <TableCell>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => navigate(`/usuarios/${usuario.id}`)}
                  >
                    Ver ficha
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {/* Cuando no existen usuarios */}
            {usuarios.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No hay usuarios registrados.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}