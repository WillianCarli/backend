const express = require('express');

const app = express();

app.get("/", (req, res) => {
    res.json({
        message: "Olá"
    });
});

app.get ('/produtos', (req, res) => {
    res.json( [{nome: 'celular'}, {nome: 'TV'}, {nome: 'Notebook'}, {nome: 'Geladeira'}] );
})

const PORT = 3000;

app.listen(process.env.PORT || PORT, () => {
    console.log("Servidor rodando na porta " + PORT)
});
