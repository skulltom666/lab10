const mysql = require("mysql2");

// Leer configuración desde variables de entorno con valores por defecto
const DB_HOST = process.env.DB_HOST || "localhost";
const DB_PORT = process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306;
const DB_USER = process.env.DB_USER || "root";
const DB_PASSWORD = process.env.DB_PASSWORD || "";
const DB_NAME = process.env.DB_NAME || "tienda";

const connection = mysql.createConnection({
  host: DB_HOST,
  port: DB_PORT,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
});

connection.connect((err) => {
  if (err) {
    // Mejor mensaje de ayuda para errores comunes (credenciales/permiso)
    console.error("Error al conectar a MySQL:", err.message);
    if (err.code === "ER_ACCESS_DENIED_ERROR") {
      console.error("Acceso denegado: revisa DB_USER/DB_PASSWORD y los permisos del usuario en MySQL.");
    }
    if (err.code === "ECONNREFUSED") {
      console.error("Conexión rechazada: ¿está MySQL corriendo en %s:%s?", DB_HOST, DB_PORT);
    }
    return;
  }
  console.log(`Conectado a MySQL ${DB_USER}@${DB_HOST}:${DB_PORT}/${DB_NAME}`);
});

module.exports = connection;
