// Importación de módulos
const express = require("express");
const cors = require("cors");
const db = require("./db");

// Inicialización de la app
const app = express();

// Middleware global
app.use(cors());
// Habilitar parsing de JSON en el body
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.send("Servidor Express funcionando para nuestro laboratorio práctico N° 10");
});

//CREATE
app.post ("/productos", (req, res) => {
    const { nombre, precio, stock, categoria } = req.body;
    // Validaciones básicas
    if (!nombre || String(nombre).trim() === "") {
        return res.status(400).json({ error: "El campo 'nombre' es obligatorio" });
    }
    if (precio === undefined || precio === null || precio === "") {
        return res.status(400).json({ error: "El campo 'precio' es obligatorio" });
    }
    const precioNum = Number(precio);
    if (Number.isNaN(precioNum) || precioNum < 0) {
        return res.status(400).json({ error: "El campo 'precio' debe ser un número válido >= 0" });
    }

    db.query(
        "INSERT INTO productos (nombre, precio, stock, categoria) VALUES (?, ?, ?, ?)",
        [nombre, precioNum, stock || 0, categoria || null],
        (err, result) => {
            if (err) return res.status(500).json({ error: err });
            res.status(201).json({ id: result.insertId, nombre, precio: precioNum, stock: stock || 0, categoria: categoria || null });
        }
    );
});

//READ
app.get ("/productos", (req, res) => {
    db.query("SELECT * FROM productos", (err, rows) => {
        if (err) return res.status(500).json({ error: err });
        res.json(rows);
    });
});

//READ POR ID
app.get ("/productos/:id", (req, res) => {
    const { id } = req.params;
    db.query("SELECT * FROM productos WHERE id = ?", [id], (err, rows) => {
        if (err) return res.status(500).json({ error: err });
        res.json(rows[0]);
    });
});

//UPDATE
app.put ("/productos/:id", (req, res) => {
    const { id } = req.params;
    const { nombre, precio, stock, categoria } = req.body;

    // Opcional: validar si se envía precio, que sea número válido
    if (precio !== undefined && precio !== null && precio !== "") {
        const precioNum = Number(precio);
        if (Number.isNaN(precioNum) || precioNum < 0) {
            return res.status(400).json({ error: "El campo 'precio' debe ser un número válido >= 0" });
        }
    }

    db.query(
        "UPDATE productos SET nombre = ?, precio = ?, stock = ?, categoria = ? WHERE id = ?",
        [nombre, precio, stock, categoria, id],
        (err) => {
            if (err) return res.status(500).json({ error: err });
            res.json({ message: "Producto actualizado correctamente" });
        }
    );
});

//DELETE
app.delete ("/productos/:id", (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM productos WHERE id = ?", [id], (err) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "Producto eliminado correctamente" });
    });
});

// FILTRAR POR CATEGORÍA
app.get("/productos/categoria/:categoria", (req, res) => {
    const { categoria } = req.params;
    db.query("SELECT * FROM productos WHERE categoria = ?", [categoria], (err, rows) => {
        if (err) return res.status(500).json({ error: err });
        res.json(rows);
    });
});

// Inicio del servidor
app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
