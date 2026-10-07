import Message from "../components/Message.jsx"
import { useState,useEffect} from "react";
import  MemberList from "../components/MemberList.jsx"
import ChatInput from "../components/ChatInput.jsx";
import {useLocation} from "react-router-dom";
import { sendMessage } from "../service/ChatService";
import "./pages.css";

function ChatRoom(){

    const location=useLocation();

    const {name,chatCode,userId}= location.state ||{};

    const [showMembers,setShowMembers]=useState(false)
    const [messages, setMessages] = useState([]);
    const [members, setMembers] = useState([]);


    useEffect(() => {
        async function loadMembers() {
            try {
                const response = await fetch(
                    `http://localhost:8080/api/users/members?chatCode=${chatCode}`
                );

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

   async  function handleSendMessage(messageText){

        try {
            const response = await sendMessage(
                messageText,
                userId,
                chatCode
            );

            console.log("Message sent:", response.data);
            const newMessage={
                sender:name,
                message:messageText
            }
            setMessages([...messages,newMessage]);
        }catch (error) {
            console.error("Failed to send message:", error);
        }


    }
    useEffect(() => {

        const socket = new WebSocket("ws://localhost:8080/ws");

        socket.onopen = () => {
            console.log("WebSocket connected");

            socket.send("Hello from React");
        };

        socket.onclose = () => {
            console.log("WebSocket disconnected");
        };

    }, []);
    return(

        <div className={"chatroom-wrapper"}>
            <div>
               <h2>{chatCode}</h2>
            </div>

            <div className="members-menu">
                <button  className="member-button" onClick={() => setShowMembers(!showMembers)}>
                    👥
                </button>

                {showMembers && <MemberList members={members} />}


            </div>

            <div>
                {messages.map((msg, index) => (
                    <Message
                        key={index}
                        sender={msg.sender}
                        message={msg.message}
                    />
                ))}
            </div>

            <div>
                <ChatInput onSendMessage={handleSendMessage}/>
            </div>
        </div>
    )
}

export default ChatRoom;