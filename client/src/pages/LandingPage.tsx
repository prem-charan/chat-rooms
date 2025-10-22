import { toast } from "sonner"
import { ChatIcon } from "../icons/ChatIcon"
import { useRef } from "react"
import { config } from "../config";
import axios from "axios";
import { useNavigate } from "react-router";
import { DarkThemeIcon } from "../icons/DarkthemeIcon";

export const LandingPage = () => {
    const nameRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    const createRoom = async () => {
        if (!nameRef.current) return;
        const username = nameRef.current.value.trim();
     
        if (!username) return toast.error("Please enter your name!");
        await axios.post(`${config.BACKEND_URL}/api/v1/createRoom`, { username });
        
        toast.success("New Room created");
        navigate("/chat");
    }

    return (
        <div>
            <div className="absolute top-4 right-6 z-10 p-2 w-8 h-8 rounded-md border border-gray-200 shadow-md content-center cursor-pointer hover:shadow-gray-600 hover:bg-gray-100">
                <DarkThemeIcon />
            </div>
            <div className="w-full min-h-dvh flex justify-center-safe items-center">
                <div className="border-2 border-gray-300 shadow-xl rounded-md max-w-2xl w-full mx-4 h-72 my-4 p-4">
                    <div className="flex flex-col font-mono">
                        <div className="flex">
                            <ChatIcon />
                            <h1 className="w-full text-2xl font-extrabold ml-2">Real time chat</h1>
                        </div>
                        <p className="text-gray-500">Create/join temporary rooms that expires when everyone in the room leaves.</p>
                    </div>
                    <button onClick={createRoom} className="bg-black rounded-md w-full h-12 my-2 cursor-pointer text-xl text-white font-mono">
                        Create New Room
                    </button>
                    <input ref={nameRef} type="text" placeholder="Enter your name" className="w-full font-mono border-2 border-gray-300 rounded-md h-10 px-2 mt-1 mb-3"/>
                    <div className="flex font-mono w-full">
                        <input type="text" placeholder="Enter room code" className="px-2 border-2 border-gray-300 h-10 rounded-md w-full" />
                        <button className="ml-2 bg-black w-48 rounded-md text-white cursor-pointer">Join Room</button>
                    </div>
                </div>
            </div>
        </div>
    )
}