import { io } from "socket.io-client";

const API = "http://localhost:3000";
const roomId = "PHSNLU";
const username = "client1";

const socket = io(API, {transports: ["websocket"]});
socket.on("connect", () => {
    console.log("connected:", socket.id);

    socket.emit("join-room", {roomId, username});
    
    socket.on("room-data", (data) => {
        console.log("room data:", data);
        socket.emit("send-message", {roomId, content: "yoo anon....whatsup!!..this is client1"});
    });

    socket.on("new-message", (msg) => {
        console.log("New message received:", msg);
    });

    socket.on("user-joined", (info) => {
        console.log("User joined info:", info);
    });

    socket.on("error", (e) => {
        console.log("Socket error:", e);
    });

    socket.on("disconnect", () => {
        console.log("disconnected");
    });
})