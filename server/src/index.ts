import express from "express";
import { createServer } from "http";
import { nanoid } from "nanoid";
import { Server } from "socket.io";
import { rooms, users } from "./types.js";
import cors from "cors";

const app = express();
const server = createServer(app);
const io = new Server(server);

app.use(express.json());
app.use(cors());

const findUser = (socketId: string) => {
    for (const u of users.values()) {
        if (u.socketId === socketId) return u;
    }
    return undefined;
}

app.post("/api/v1/createRoom", (req, res) => {
    const {username} = req.body;

    if (!username) return res.status(400).json({message: "Username is required"});

    const roomId = nanoid(6).toUpperCase();
    const room = {
        roomId: roomId,
        users: [],
        messages: []
    };
    rooms.set(roomId, room);
    // console.log(rooms);
    res.json({roomId, username});
});

app.post("/api/v1/rooms/:roomId/join", (req, res) => {
    const {roomId} = req.params;
    const {username} = req.body;
    // console.log(req.params);
    if (!username) return res.status(400).json({message: "Username is required"});

    const room = rooms.get(roomId);
    if (!room) return res.status(404).json({message: "Room not found"});

    res.json({roomId, username});
});

io.on("connection", (socket) => {
    console.log("User connected: ", socket.id);

    socket.on("join-room", (data) => {
        const {roomId, username} = data;
        const room = rooms.get(roomId);
        if (!room) {
            socket.emit("error", {message: "Invalid roomId"});
            return;
        }
        const userId = nanoid(10);
        const user = {
            userId,
            username,
            roomId,
            socketId: socket.id
        };
        users.set(userId, user);
        room.users.push(user);

        socket.join(roomId);

        io.to(roomId).emit("user-joined", {
            userId,
            username,
            userCount: room.users.length
        });

        socket.emit("room-data", {
            roomId, 
            users: room.users.map(u => ({userId: u.userId, username: u.username})),
            messages: room.messages
        });
    });

    socket.on("send-message", (data) => {
        const {roomId, content} = data;
        const user = findUser(socket.id);
        if (!user || user.roomId !== roomId) {
            socket.emit("error", {message: "You are not in this room"});
            return;
        }

        const room = rooms.get(roomId);
        if (!room) {
            socket.emit("error", {message: "Room not found"});
            return;
        }

        const message = {
            messageId: nanoid(10),
            userId: user.userId,
            username: user.username,
            content: content.trim(),
            timestamp: new Date().toLocaleString(undefined, {timeZone: "Asia/Kolkata"})
        };

        room.messages.push(message);
        io.to(roomId).emit("new-message", message);
    });

    socket.on("disconnect", () => {
        const user = findUser(socket.id);
        if (!user) {
            console.log("User disconnected:", socket.id);
            return;
        }

        users.delete(user.userId);
        const room  = user.roomId ? rooms.get(user.roomId) : undefined;
        if (room) {
            room.users = room.users.filter(u => u.userId !== user.userId);

            io.to(room.roomId).emit("user-left", {
                userId: user.userId,
                username: user.username,
                userCount: room.users.length
            });

            if (room.users.length === 0) {
                rooms.delete(room.roomId);
                console.log(`Deleted empty room ${room.roomId}`);
            }
        }
        console.log("User disconnected:", socket.id);
    });
});

server.listen(3000, () => {
    console.log("server is running on port 3000");
})
