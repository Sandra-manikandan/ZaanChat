import Message from "../components/Message.jsx"
import { useState} from "react";
import  MemberList from "../components/MemberList.jsx"
import ChatInput from "../components/ChatInput.jsx";
import {useLocation} from "react-router-dom";
import "./pages.css";

function ChatRoom(){

    const location=useLocation();

    const {name,chatCode}= location.state ||{};
    const [showMembers,setShowMembers]=useState(false)
    const[messages,setMessages]=useState([{
        sender:"Sandra",
        message: "Hey"
        },
        {
            sender: "Pavi",
            message: "Hlo"
        }
    ])

    function handleSendMessage(messageText){

        const newMessage={
            sender:name,
            message:messageText
        }
        setMessages([...messages,newMessage]);
    }
    return(

        <div className={"chatroom-wrapper"}>
            <div>
               <h2>{chatCode}</h2>
            </div>

            <div className="members-menu">
                <button  className="member-button" onClick={() => setShowMembers(!showMembers)}>
                    👥
                </button>

                {showMembers && <MemberList />}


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