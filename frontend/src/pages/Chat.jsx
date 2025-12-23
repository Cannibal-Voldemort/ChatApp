import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { socket } from "../socket/socket";
import Sidebar from "../component/sidebar";
import ChatWindow from "../component/chatWindow";
import { logout } from "../store/authSlice";
import { useNavigate } from "react-router-dom";

export default function Chat() {
    const { user } = useSelector(state => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user?._id) return;

        socket.connect();
        socket.emit("join", user._id);

        return () => {
            socket.off();
            socket.disconnect();
        };
    }, [user]);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/");
    };

    return (
        <div className="flex h-screen">
            <Sidebar onLogout={handleLogout} />
            <ChatWindow />
        </div>
    );
}


