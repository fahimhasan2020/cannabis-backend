import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import { SocketUser } from '../models/SocketUser.js';
export const configureSocket = (server) => {
    
//   const io = new Server(server);
    const io = new Server(server, {
        path: "/cb/socket", 
        cors: {
        origin: "*", 
        methods: ["GET", "POST"],
        allowedHeaders: ["token"]
        }
    });
  
  
  // Middleware to authenticate JWT
  const authenticateToken = (socket, next) => {
    const token = socket.handshake.headers.token;
    
    if (!token) {
      return next(new Error('Authentication error: No token provided'));
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        return next(new Error('Authentication error: Invalid token'));
      }
     
    const timestamp = decoded.exp;
    // Convert to milliseconds and to ISO string with timezone offset
    const date = new Date(timestamp * 1000);

    const isoStringWithOffset = date.toISOString(); // outputs: "2025-09-09T11:32:03.000Z"

      
      socket.user = decoded;
    //   const socketJson = JSON.stringify({socket})
    //   console.log(socketJson, '===>socketJson')
      SocketUser.create({
        userId:decoded.id,
        socketId:socket.id,
        expiresAt:isoStringWithOffset,
        // socket:socketJson
      })
      next();
    });
  };

  io.use(authenticateToken);

  io.on('connection', (socket) => {
    console.log(`User ${socket.user.id} connected`);
    socket.on('disconnect', async() => {
      console.log(`User ${socket.user.id} disconnected`);
      await SocketUser.deleteOne({ socketId: socket.id });
    });
  });

  return io;
};

export const attachIO = (io) => (req, res, next) => {
    req.io = io;
    next();
  };