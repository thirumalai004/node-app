const express = require('express');

const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const port = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

// Keep this for ECS / load balancer health checks
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const users = new Map(); // socket.id -> display name

io.on('connection', (socket) => {
  socket.on('join', (name) => {
    const clean = String(name || '').trim().slice(0, 20) || 'Guest';
    users.set(socket.id, clean);
    io.emit('users', [...users.values()]);
    io.emit('system', `${clean} joined the chat`);
  });

  socket.on('message', (text) => {
    const name = users.get(socket.id);
    const clean = String(text || '').trim().slice(0, 500);
    if (!name || !clean) return;
    io.emit('message', { name, text: clean, time: Date.now() });
  });

  socket.on('typing', () => {
    const name = users.get(socket.id);
    if (name) socket.broadcast.emit('typing', name);
  });

  socket.on('disconnect', () => {
    const name = users.get(socket.id);
    users.delete(socket.id);
    if (name) {
      io.emit('users', [...users.values()]);
      io.emit('system', `${name} left the chat`);
    }
  });
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Server listening on port ${port}`);
});
