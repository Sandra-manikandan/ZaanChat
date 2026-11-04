import Message from "../components/Message.jsx";
import { useState, useEffect, useRef, useCallback } from "react";
import MemberList from "../components/MemberList.jsx";
import ChatInput from "../components/ChatInput.jsx";
import { useLocation } from "react-router-dom";
import "./pages.css";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

function ChatRoom() {
    const location = useLocation();
    const { name, chatCode } = location.state || {};
    const [showMembers, setShowMembers] = useState(false);
    const [messages, setMessages] = useState([]);
    const [members, setMembers] = useState([]);
    const socketRef = useRef(null);

    // Helper function to fetch members list
    const fetchMembers = useCallback(async () => {
        if (!chatCode) return;
        try {
            const response = await fetch(
                `${API_URL}/users/members?chatCode=${encodeURIComponent(chatCode)}`
            );
            if (!response.ok) {
                throw new Error("Failed to load members");
            }
            const data = await response.json();
            setMembers(data);
        } catch (error) {
            console.error("Failed to load members:", error);
        }
    }, [chatCode]);

    // Initial fetch for members
    useEffect(() => {
        fetchMembers();
    }, [fetchMembers]);

    // Handle dropdown toggle and refresh list on open
    const handleToggleMembers = () => {
        setShowMembers(previous => {
            const nextState = !previous;
            if (nextState) {
                fetchMembers();
            }
            return nextState;
        });
    };

    // Connect to WebSocket
    useEffect(() => {
        if (!chatCode) {
            console.error("Chat code is missing");
            return;
        }

        const WS_URL = API_URL.replace(/^http/, "ws").replace(/\/api$/, "");
        const socket = new WebSocket(`${WS_URL}/ws`);
        socketRef.current = socket;

        socket.onopen = () => {
            console.log("WebSocket connected");
            socket.send(JSON.stringify({
                type: "JOIN",
                chatCode: chatCode.trim().toUpperCase()
            }));
        };

        // Receive messages from Spring Boot
        socket.onmessage = (event) => {
            console.log("Message received from Spring Boot:", event.data);
            try {
                const receivedMessage = JSON.parse(event.data);

                if (
                    typeof receivedMessage.sender !== "string" ||
                    typeof receivedMessage.message !== "string"
                ) {
                    console.error("Unexpected message format:", receivedMessage);
                    return;
                }

                setMessages(previousMessages => [
                    ...previousMessages,
                    {
                        sender: receivedMessage.sender,
                        message: receivedMessage.message
                    }
                ]);
            } catch (error) {
                console.error("Could not parse received message:", error);
            }
        };

        socket.onerror = (event) => {
            console.error("WebSocket error:", event);
        };

        socket.onclose = (event) => {
            console.log(
                "WebSocket disconnected. Code:",
                event.code
            );
        };

        return () => {
            socket.close();
            if (socketRef.current === socket) {
                socketRef.current = null;
            }
        };
    }, [chatCode]);

    // Send a message with the sender's name
    function handleSendMessage(messageText) {
        const socket = socketRef.current;

        if (!name || !name.trim()) {
            console.error("Sender name is missing");
            return;
        }

        if (socket && socket.readyState === WebSocket.OPEN) {
            const outgoingMessage = {
                type: "MESSAGE",
                sender: name.trim(),
                message: messageText
            };

            console.log("Sending message:", outgoingMessage);
            socket.send(JSON.stringify(outgoingMessage));
        } else {
            console.error("WebSocket is not connected yet");
        }
    }

    return (
        <div className="chatroom-wrapper">
            {/* Chat header */}
            <div>
                <h2>{chatCode}</h2>
            </div>

            {/* Members dropdown */}
            <div className="members-menu">
                <button
                    className="member-button"
                    onClick={handleToggleMembers}
                >
                    👥
                </button>

                {showMembers && (
                    <MemberList members={members} />
                )}
            </div>

            {/* Display messages */}
            <div className="messages-container">
                {messages.map((msg, index) => (
                    <Message
                        key={index}
                        sender={msg.sender}
                        message={msg.message}
                    />
                ))}
            </div>

            {/* Message input */}
            <div>
                <ChatInput onSendMessage={handleSendMessage} />
            </div>
        </div>
    );
}

export default ChatRoom;