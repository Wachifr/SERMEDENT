console.log("Servidor iniciando...");

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// CONEXIÓN A MYSQL
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "sermedent_db"
});

db.connect((err) => {
    if (err) {
        console.log("Error de conexión:", err);
    } else {
        console.log("Conectado a MySQL");
    }
});

// RUTA DE PRUEBA
app.get("/", (req, res) => {
    res.send("Servidor funcionando correctamente");
});

// LOGIN REAL
app.post("/login", (req, res) => {
    const { usuario, password } = req.body;

    const sql = "SELECT * FROM usuarios WHERE usuario = ? AND password = ?";

    db.query(sql, [usuario, password], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ error: "Error en servidor" });
        }

        if (result.length > 0) {
            res.json({ success: true, user: result[0] });
        } else {
            res.json({ success: false });
        }
    });
});




app.post("/registrar-usuario", (req, res) => {
    const { usuario, password, rol } = req.body;

    const sql = "INSERT INTO usuarios (usuario, password, rol) VALUES (?, ?, ?)";

    db.query(sql, [usuario, password, rol], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ success: false });
        }

        res.json({ success: true });
    });
});







// INICIAR SERVIDOR
app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
});


app.get("/usuarios", (req, res) => {
    db.query("SELECT * FROM usuarios", (err, result) => {
        if (err) return res.send(err);
        res.json(result);
    });
});





app.get("/usuarios", (req, res) => {
    db.query("SELECT * FROM usuarios", (err, result) => {
        if (err) {
            return res.status(500).json({ error: "Error en la consulta" });
        }
        res.json(result);
    });
});