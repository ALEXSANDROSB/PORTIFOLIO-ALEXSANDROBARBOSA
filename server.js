const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Servir arquivos estáticos da pasta atual
app.use(express.static(__dirname));

let visitantesAtivos = 0;

io.on('connection', (socket) => {
    visitantesAtivos++;
    console.log(`> Novo visitante conectado! Total online: ${visitantesAtivos}`);
    
    // Atualiza todos os clientes com o número atual de visitantes
    io.emit('atualizar-visitantes', visitantesAtivos);

    socket.on('disconnect', () => {
        visitantesAtivos--;
        console.log(`> Visitante desconectado. Total online: ${visitantesAtivos}`);
        io.emit('atualizar-visitantes', visitantesAtivos);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`🚀 Servidor rodando com Node.js em: http://localhost:${PORT}`);
});