import { Schema, model } from 'mongoose';

const ConnectedUserSchema = new Schema({
  userId: {
    type: String,
    required: true,
    index: true
  },
  socketId: {
    type: String,
    required: true,
    unique: true
  },
  connectedAt: {
    type: Date,
    default: Date.now
  },
  expiresAt: {
    type: Date,
    required: true,
    index: { expires: 0 }  
  },
  socket: {
    type: Schema.Types.Mixed,
    default: {}
  }
});

const SocketUser = model('SocketUser', ConnectedUserSchema);

export { SocketUser };
