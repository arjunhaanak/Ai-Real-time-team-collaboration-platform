import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { useSocket } from "../context/SocketContext";
import { useAuth } from "../context/AuthContext";
import { 
  Send, 
  Smile, 
  Paperclip, 
  Search, 
  Phone, 
  Video, 
  MoreVertical,
  Hash
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ChatWindow = () => {
  const { channelId } = useParams();
  const { socket } = useSocket();
  const { user } = useAuth();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Mock initial messages
  useEffect(() => {
    setMessages([
      { id: 1, sender: "Alice", content: "Hey team! How is the project going?", time: "10:30 AM", isMe: false },
      { id: 2, sender: "Bob", content: "Working on the backend integration. Almost there!", time: "10:32 AM", isMe: false },
      { id: 3, sender: "You", content: "Great! I'm finishing up the UI components.", time: "10:35 AM", isMe: true },
    ]);
  }, [channelId]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const newMessage = {
      id: Date.now(),
      sender: user.name,
      content: message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    setMessages([...messages, newMessage]);
    setMessage("");

    // Socket logic
    if (socket) {
      socket.emit("sendMessage", {
        channelId,
        content: message,
        senderId: user.id
      });
    }
  };

  return (
    <div className="flex flex-col h-full bg-dark-950/40">
      {/* Header */}
      <header className="h-16 border-b border-dark-800 flex items-center justify-between px-6 bg-dark-900/10 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center text-primary-400">
            <Hash size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-dark-100">general</h3>
            <p className="text-xs text-dark-500">Channel for general announcements</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-dark-400">
          <button className="p-2 hover:bg-dark-800 rounded-lg transition-colors"><Search size={20} /></button>
          <button className="p-2 hover:bg-dark-800 rounded-lg transition-colors"><Phone size={20} /></button>
          <button className="p-2 hover:bg-dark-800 rounded-lg transition-colors"><Video size={20} /></button>
          <div className="w-px h-6 bg-dark-800 mx-2" />
          <button className="p-2 hover:bg-dark-800 rounded-lg transition-colors"><MoreVertical size={20} /></button>
        </div>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((msg, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={msg.id}
            className={`flex ${msg.isMe ? "justify-end" : "justify-start"} items-end gap-3`}
          >
            {!msg.isMe && (
              <img 
                src={`https://ui-avatars.com/api/?name=${msg.sender}&background=6366f1&color=fff`} 
                alt={msg.sender} 
                className="w-8 h-8 rounded-lg"
              />
            )}
            
            <div className={`max-w-[70%] space-y-1 ${msg.isMe ? "items-end" : "items-start"}`}>
              <div className={`px-4 py-2.5 rounded-2xl ${
                msg.isMe 
                  ? "bg-primary-600 text-white rounded-br-none" 
                  : "bg-dark-800 text-dark-100 rounded-bl-none"
              }`}>
                <p className="text-sm">{msg.content}</p>
              </div>
              <p className="text-[10px] text-dark-500 px-1">{msg.isMe ? "Seen" : msg.sender} • {msg.time}</p>
            </div>
          </motion.div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-6">
        <form 
          onSubmit={handleSendMessage}
          className="glass-card p-2 flex items-center gap-2 border-dark-700/50"
        >
          <button type="button" className="p-2 text-dark-500 hover:text-dark-200 transition-colors">
            <Paperclip size={20} />
          </button>
          <input 
            type="text"
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 px-2 text-dark-100 placeholder:text-dark-500"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <div className="flex items-center gap-1">
            <button type="button" className="p-2 text-dark-500 hover:text-dark-200 transition-colors">
              <Smile size={20} />
            </button>
            <button 
              type="submit"
              className="p-2.5 bg-primary-600 hover:bg-primary-500 text-white rounded-xl shadow-lg transition-all active:scale-95"
            >
              <Send size={18} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatWindow;
