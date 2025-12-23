export default function MessageBubble({ msg, own, isTyping }) {
    const time = msg?.createdAt
        ? new Date(msg.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        : "";

    return (
        <div className={`mb-2 ${own ? "text-right" : "text-left"}`}>
            <span
                className={`inline-block px-3 py-2 rounded-lg max-w-xs break-words 
          ${own ? "bg-blue-500 text-white" : "bg-gray-300"}
          ${isTyping ? "italic text-gray-500 animate-pulse" : ""}
        `}
            >
                {msg.message}
            </span>
            {time && <div className="text-xs text-gray-400 mt-1">{time}</div>}
        </div>
    );
}




