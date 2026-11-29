// routes/usuarios.js

const express = require('express');
const pool = require('../db');

const verificarToken = require('../middleware/auth');
const soloAdmin = require('../middleware/adminAuth');
const requiereAprobacion = require('../middleware/requiereAprobacion');

const router = express.Router();

// Roles que el administrador puede asignar
const rolesAsignables = [
  'solicitante',
  'tecnico',
  'enfermeria',
  'limpieza',
  'seguridad'
];

// ======================================================
// LISTAR USUARIOS
// Protegido: token + cuenta aprobada + administrador
// ======================================================

router.get(
  '/',
  verificarToken,
  requiereAprobacion,
  soloAdmin,
  async (req, res) => {
    try {
      const result = await pool.query(
        `SELECT
            id,
            nombre,
            apellido,
            email,
            rol,
            aprobado,
            email_verificado,
            fecha_creacion
         FROM usuario
         ORDER BY fecha_creacion DESC`
      );

      res.json(result.rows);

    } catch (err) {
      console.error('Error al listar usuarios:', err);

      res.status(500).json({
        error: 'No se pudieron obtener los usuarios'
      });
    }
  }
);

// ======================================================
// MODIFICAR ROL DE USUARIO
// Protegido: token + cuenta aprobada + administrador
// ======================================================

router.patch(
  '/:id/rol',
  verificarToken,
  requiereAprobacion,
  soloAdmin,
  async (req, res) => {
    const { id } = req.params;
    const { rol } = req.body;

    // Validar rol permitido
    if (!rolesAsignables.includes(rol)) {
      return res.status(400).json({
        error: 'El rol solicitado no es válido'
      });
    }

    try {
      // No permitir modificar el rol de otro administrador
      const usuarioExistente = await pool.query(
        `SELECT id, rol
         FROM usuario
         WHERE id = $1`,
        [id]
      );

      if (usuarioExistente.rows.length === 0) {
        return res.status(404).json({
          error: 'Usuario no encontrado'
        });
      }

      if (usuarioExistente.rows[0].rol === 'administrador') {
        return res.status(403).json({
          error: 'No se puede modificar el rol de un administrador'
        });
      }

      const result = await pool.query(
        `UPDATE usuario
         SET rol = $1
         WHERE id = $2
         RETURNING
            id,
            nombre,
            apellido,
            email,
            rol,
            aprobado,
            fecha_creacion`,
        [rol, id]
      );

      res.json(result.rows[0]);

    } catch (err) {
      console.error('Error al modificar rol:', err);

      res.status(500).json({
        error: 'No se pudo actualizar el rol del usuario'
      });
    }
  }
);

// ======================================================
// APROBAR USUARIO
// Protegido: token + cuenta aprobada + administrador
// ======================================================

router.patch(
  '/:id/aprobar',
  verificarToken,
  requiereAprobacion,
  soloAdmin,
  async (req, res) => {
    const { id } = req.params;

    try {
      // Verificar que el usuario exista y revisar su estado
      const usuarioExistente = await pool.query(
        `SELECT
            id,
            rol,
            aprobado,
            email_verificado
         FROM usuario
         WHERE id = $1`,
        [id]
      );

      if (usuarioExistente.rows.length === 0) {
        return res.status(404).json({
          error: 'Usuario no encontrado'
        });
      }

      const usuario = usuarioExistente.rows[0];

      // No aprobar cuentas de administrador desde este endpoint
      if (usuario.rol === 'administrador') {
        return res.status(403).json({
          error: 'No se puede modificar la aprobación de un administrador'
        });
      }

      // Verificar correo electrónico
      if (!usuario.email_verificado) {
        return res.status(400).json({
          error: 'El usuario debe verificar su correo antes de ser aprobado'
        });
      }

      // Si ya está aprobado
      if (usuario.aprobado) {
        return res.status(400).json({
          error: 'El usuario ya se encuentra aprobado'
        });
      }

      // Aprobar usuario
      const result = await pool.query(
        `UPDATE usuario
         SET aprobado = TRUE
         WHERE id = $1
         RETURNING
            id,
            nombre,
            apellido,
            email,
            rol,
            aprobado,
            fecha_creacion`,
        [id]
      );

      res.json(result.rows[0]);

    } catch (err) {
      console.error('Error al aprobar usuario:', err);

      res.status(500).json({
        error: 'No se pudo aprobar al usuario'
      });
    }
  }
);

module.exports = router;