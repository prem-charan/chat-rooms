export interface User {
    userId: string;
    username: string;
    roomId: string | null;
    socketId: string;
}

export interface Room {
    roomId: string;
    users: User[];
    messages: Message[];
}

export interface Message {
    messageId: string;
    userId: string;
    username: string;
    content: string;
    timestamp: string;
}

export const users = new Map<string, User>();
export const rooms = new Map<string, Room>();