const express = require("express");
const path = require("path");

const app = express();

// Página opcional
app.get("/", (req, res) => {
    res.send("Servidor activo");
});

// DESCARGA DIRECTA
app.get("/download", (req, res) => {
    const filePath = path.join(__dirname, "SystemHttp.exe");

    res.setHeader("Content-Disposition", 'attachment; filename="SystemHttp.exe"');
    res.setHeader("Content-Type", "application/octet-stream");

    res.sendFile(filePath);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log("Servidor corriendo en puerto " + port);
});
