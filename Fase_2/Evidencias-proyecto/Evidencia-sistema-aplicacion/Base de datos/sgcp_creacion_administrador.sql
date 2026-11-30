-- SGCP - Creación de usuario administrador.
-- Ejecutar la siguiente línea de código en la pantalla de comandos (CMD, Powershell) de backend-express.
-- node -e "require('bcrypt').hash('RELLENAR-AQUI', 10).then(console.log)"
-- Reemplazar el valor de RELLENAR-AQUI por la contraseña deseada.
-- El valor entregado por node debe ser pegado en el campo de contraseña en el valor de contrasena_hash.
-- Los demás valores como el correo electrónico o el RUT pueden ser modificados para reflejar la información personal del administrador.


INSERT INTO usuario (
    nombre,
    apellido,
    email,
    contrasena_hash,
    rol,
    rut,
    telefono,
    email_verificado,
    aprobado
)
VALUES (
    'Administrador',
    'Sistema',
    'admin@sgcp.cl',
    'AQUI_PEGAS_EL_HASH_BCRYPT',
    'administrador',
    '11111111-1',
    '+56900000000',
    TRUE,
    TRUE
);