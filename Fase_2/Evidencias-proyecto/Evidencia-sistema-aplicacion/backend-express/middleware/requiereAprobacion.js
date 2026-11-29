const pool = require('../db');

async function requiereAprobacion(req, res, next) {
  try {
    const usuarioId = req.usuario.id;

    const result = await pool.query(
      `SELECT id, rol, aprobado
       FROM usuario
       WHERE id = $1`,
      [usuarioId]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        error: 'Usuario no encontrado'
      });
    }

    const usuarioActual = result.rows[0];

    if (!usuarioActual.aprobado) {
      return res.status(403).json({
        error: 'Tu cuenta aún no ha sido aprobada por un administrador',
        codigo: 'CUENTA_NO_APROBADA'
      });
    }

    // Actualización de datos.
    req.usuario.rol = usuarioActual.rol;
    req.usuario.aprobado = usuarioActual.aprobado;

    next();

  } catch (err) {
    console.error('Error verificando aprobación:', err);

    return res.status(500).json({
      error: 'No se pudo verificar la aprobación de la cuenta'
    });
  }
}

module.exports = requiereAprobacion;