import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { socket } from "../socket/socket";
import { addMessage, setTyping, stopTyping, getMessages } from "../store/chatSlice";
import MessageBubble from "./messageBubble";
import ChatInput from "./chatInput";

export default function ChatWindow() {
    const dispatch = useDispatch();
    const { messages, selectedUser, typingUser } = useSelector((state) => state.chat);
    const { user, token } = useSelector((state) => state.auth);

    // Fetch messages + join room when a user is selected
    useEffect(() => {
        if (!selectedUser) return;
        dispatch(getMessages({ token, userId: selectedUser._id }));

        socket.emit("join-room", {
            senderId: user._id,
            receiverId: selectedUser._id,
        });

        const handleReceive = (data) => dispatch(addMessage(data));
        const handleTyping = (name) => dispatch(setTyping(name));
        const handleStopTyping = () => dispatch(stopTyping());

        socket.on("receive-message", handleReceive);
        socket.on("typing", handleTyping);
        socket.on("stop-typing", handleStopTyping);

        return () => {
            socket.off("receive-message", handleReceive);
            socket.off("typing", handleTyping);
            socket.off("stop-typing", handleStopTyping);
        };
    }, [selectedUser, dispatch, token, user._id]);

    if (!selectedUser)
        return (
            <div className="w-2/3 flex items-center justify-center text-gray-500">
                Select a user to start chat 💙
            </div>
        );

    return (
        <div className="w-2/3 flex flex-col">
            <div className="p-3 border-b font-semibold">{selectedUser.name}</div>

            <div className="flex-1 p-4 overflow-y-auto">
                {messages.map((msg) => (
                    <MessageBubble
                        key={msg._id || msg.createdAt}
                        msg={msg}
                        own={msg.sender === user._id}
                    />
                ))}

                {/* Typing bubble */}
                {typingUser && (
                    <MessageBubble msg={{ message: "Typing..." }} own={false} isTyping />
                )}
            </div>

            <ChatInput receiverId={selectedUser._id} />
        </div>
    );
}
