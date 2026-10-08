import Message from "../components/Message.jsx";
import { useState, useEffect, useRef } from "react";
import MemberList from "../components/MemberList.jsx";
import ChatInput from "../components/ChatInput.jsx";
import { useLocation } from "react-router-dom";
import "./pages.css";

function ChatRoom() {

    const location = useLocation();
    const { name, chatCode } = location.state || {};

    const [showMembers, setShowMembers] = useState(false);
    const [messages, setMessages] = useState([]);
    const [members, setMembers] = useState([]);

    const socketRef = useRef(null);

    // Load members in the chat
    useEffect(() => {

        async function loadMembers() {
            try {
                const response = await fetch(
                    `http://localhost:8080/api/users/members?chatCode=${chatCode}`
                );

                if (!response.ok) {
                    throw new Error("Failed to load members");
                }

                const data = await response.json();
                setMembers(data);

            } catch (error) {
                console.error("Failed to load members:", error);
            }
        }

        if (chatCode) {
            loadMembers();
        }

    }, [chatCode]);


    // Connect to WebSocket
    useEffect(() => {

        if (!chatCode) {
            console.error("Chat code is missing");
            return;
        }

        const socket = new WebSocket("ws://localhost:8080/ws");

        socketRef.current = socket;

        socket.onopen = () => {

            console.log("WebSocket connected");

            socket.send(JSON.stringify({
                type: "JOIN",
                chatCode: chatCode
            }));
        };


        // Receive messages from Spring Boot
        socket.onmessage = (event) => {

            console.log("Message received in React:", event.data);

            try {

                const receivedMessage = JSON.parse(event.data);

                setMessages(previousMessages => [
                    ...previousMessages,
                    {
                        sender: receivedMessage.sender,
                        message: receivedMessage.message
                    }
                ]);

            } catch (error) {
                console.error("Failed to read received message:", error);
            }
        };


        socket.onerror = (error) => {
            console.error("WebSocket error:", error);
        };


        socket.onclose = () => {
            console.log("WebSocket disconnected");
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

        if (socket && socket.readyState === WebSocket.OPEN) {

            console.log("Sending message:", messageText);

            socket.send(JSON.stringify({
                type: "MESSAGE",
                sender: name,
                message: messageText
            }));

        } else {
            console.log("WebSocket is not connected yet");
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
                    onClick={() => setShowMembers(!showMembers)}
                >
                    👥
                </button>

                {showMembers && (
                    <MemberList members={members} />
                )}

            </div>


            {/* Display messages */}
            <div>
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