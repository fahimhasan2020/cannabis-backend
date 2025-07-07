import { SocketUser } from "../models/SocketUser.js"
export const sendNotificationToAssignedDriver = async (io, message, toUserId, data)=>{
    try{
        const conncetedDevices = await SocketUser.find({userId:toUserId}).lean();
        conncetedDevices?.forEach((socket) => {
            io.to(socket.socketId).emit('ASSIGN_ORDER_TO_DRIVER', {message, data});
        });
    }catch(error){
        console.log(error)
    }
}