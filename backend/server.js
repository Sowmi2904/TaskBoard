require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');
const msgRoutes = require('./routes/messages');
const Message = require('./models/Message');

const app = express();
const server = http.createServer(app);

const io = require('socket.io')(server, {
  cors: { origin: process.env.CLIENT_URL || '*' }
});

connectDB(process.env.MONGO_URI);

app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/messages', msgRoutes);

// Socket.IO for bonus realtime chat
io.on('connection', (socket) => {
  console.log('Socket connected', socket.id);

  socket.on('sendMessage', async (data) => {
    // data: { userId, userName, message }
    const msg = new Message({ userId: data.userId, userName: data.userName, message: data.message });
    await msg.save();
    io.emit('newMessage', msg); // broadcast to all
  });

  socket.on('disconnect', () => console.log('Socket disconnected', socket.id));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on ${PORT}`));
