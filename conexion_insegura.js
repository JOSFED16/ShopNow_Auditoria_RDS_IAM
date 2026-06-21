/*
==================================================
SHOPNOW - EVIDENCIA 1
CONFIGURACIÓN INSEGURA
==================================================

AWS:
Plataforma Cloud utilizada por ShopNow.

RDS:
Servicio administrado de bases de datos relacionales.

Hallazgo:
La aplicación utiliza una cuenta administradora
para todas las operaciones.

Observación:
Esto contradice el principio de menor privilegio,
ya que la aplicación posee más permisos de los
necesarios para cumplir su función.
*/

const mysql = require("mysql2");

const connection = mysql.createConnection({

    // Endpoint ficticio utilizado para la auditoría
    host: "shopnow-rds.amazonaws.com",

    // Riesgo:
    // La aplicación utiliza una cuenta administradora.
    user: "admin",

    // Beneficio del menor privilegio:
// Limitar los permisos reduce el impacto de un posible
// acceso no autorizado o una vulnerabilidad en la aplicación.

    // Riesgo:
    // Credencial expuesta directamente en el código.
    password: "123456",

    // Riesgo adicional:
// Las credenciales almacenadas en el código pueden
// terminar expuestas en repositorios o respaldos.

    database: "shopnow"

});

connection.connect((err) => {

    if (err) {

        console.error(
            "EVIDENCIA DE AUDITORÍA:",
            err.message
        );

        return;
    }

    console.log("Conexión establecida");

});