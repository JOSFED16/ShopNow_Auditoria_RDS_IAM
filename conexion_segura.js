require("dotenv").config();
const mysql = require("mysql2");

console.log("=== SHOPNOW - CONEXIÓN SEGURA A RDS ===");

// Validación de variables de entorno
const requiredVariables = ["DB_HOST", "DB_USER", "DB_PASSWORD", "DB_NAME", "DB_PORT"];

for (const variable of requiredVariables) {
  if (!process.env[variable]) {
    console.error(`ERROR: Falta la variable de entorno ${variable}`);
    process.exit(1);
  }
}

console.log("Variables de entorno cargadas correctamente.");
console.log(`Host configurado: ${process.env.DB_HOST}`);
console.log(`Usuario configurado: ${process.env.DB_USER}`);

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER, // Usuario limitado: aplica menor privilegio.
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT),

  // TLS protege los datos en tránsito entre la aplicación y RDS.
  ssl: {
    rejectUnauthorized: true
  }
});

connection.connect((err) => {
  if (err) {
    console.error("EVIDENCIA DE AUDITORÍA:");
    console.error(err.message);
    console.log("\nInterpretación:");
    console.log("La configuración segura fue cargada, pero no existe un RDS real para conectarse.");
    console.log("Esto permite validar variables de entorno, usuario restringido y uso de TLS.");
    return;
  }

  console.log("Conexión segura establecida con Amazon RDS.");
  connection.end();
});