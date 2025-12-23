import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { socket } from "../socket/socket";
import { addMessage } from "../store/chatSlice";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";

export default function ChatInput({ receiverId }) {
    const [text, setText] = useState("");
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const handleTyping = (e) => {
        setText(e.target.value);
        socket.emit("typing", { to: receiverId, from: user.name });

        setTimeout(() => {
            socket.emit("stop-typing", { to: receiverId });
        }, 1000);
    };

    const send = () => {
        if (!text.trim()) return;
        const msg = {
            sender: user._id,
            receiverId,
            message: text,
            createdAt: new Date().toISOString(),
        };
        socket.emit("send-message", msg);
        dispatch(addMessage(msg));
        setText("");
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            send();
        }
    };

    return (
        <div className="p-2 flex items-center border-t">
            <input
                type="text"
                placeholder="Type a message..."
                value={text}
                onChange={handleTyping}
                onKeyDown={handleKeyPress}
                className="flex-1 border rounded-full px-4 py-2 focus:outline-none"
            />
            <button onClick={send} className="ml-2 text-blue-500 hover:text-blue-700">
                <PaperAirplaneIcon className="w-6 h-6 rotate-90" />
            </button>
        </div>
    );
}



