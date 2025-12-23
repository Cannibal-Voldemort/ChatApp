import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUsers } from "../store/userSlice";
import { setSelectedUser, getMessages } from "../store/chatSlice";

export default function Sidebar({ onLogout }) {
    const dispatch = useDispatch();
    const { token, user } = useSelector((state) => state.auth);
    const users = useSelector((state) => state.users.list);
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState(search);

    useEffect(() => {
        const handler = setTimeout(() => setDebouncedSearch(search), 500); // 500ms delay
        return () => clearTimeout(handler);
    }, [search]);

    useEffect(() => {
        dispatch(getUsers({ token, search: debouncedSearch }));
    }, [debouncedSearch, dispatch, token]);

    return (
        <div className="w-1/3 bg-gray-900 text-white p-4 flex flex-col">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold">Chats</h2>
                <button
                    onClick={onLogout}
                    className="text-xs bg-red-500 px-2 py-1 rounded"
                >
                    Logout
                </button>
            </div>

            {/* Search */}
            <input
                className="w-full p-2 mb-4 bg-gray-800 rounded"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {/* Users */}
            <div className="flex-1 overflow-y-auto">
                {users.map((u) => (
                    <div
                        key={u._id}
                        onClick={() => {
                            dispatch(setSelectedUser(u));
                            dispatch(getMessages({ token, userId: u._id }));
                        }}
                        className={`flex justify-between items-center p-3 rounded cursor-pointer hover:bg-gray-700
              ${u._id === user._id ? "hidden" : ""}
            `}
                    >
                        <div className="flex flex-col">
                            <span className="font-medium">{u.name}</span>
                            <span className="text-xs text-gray-400">{u.email}</span>
                        </div>
                        <span
                            className={`h-2 w-2 rounded-full ${u.isOnline ? "bg-green-500" : "bg-gray-400"
                                }`}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}


