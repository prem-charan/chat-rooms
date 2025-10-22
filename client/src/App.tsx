import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LandingPage } from "./pages/LandingPage";
import { Toaster } from "sonner";
import { ChatPage } from "./pages/ChatPage";

const App = () => {
    return (
        <div>
            <Toaster richColors position="top-center" closeButton />
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/chat" element={<ChatPage />} />
                </Routes>
            </BrowserRouter>
        </div>
    )
}

export default App;