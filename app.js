const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('ventanilla de sala municipal abierta');
});

app.get('/informacion', (req, res) => {
    res.send('Aqui se ve la informacion del contacto')
});

app.get('/contacto', (req, res) => {
    res.send(
        `Datos del contacto:
        Telefono: 3777-234566
        Email: contacto@empresa.com
        Direccion: Calle San Martin 123
        Web: www.empresa.com`
    );
});   

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});