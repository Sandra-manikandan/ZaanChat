import "../pages/pages.css"
import {useState} from "react";

function ChatInput({onSendMessage}){
    const[messageText,setMessageText]=useState("");

    function  handleSend(){

        if (messageText.trim() === "") {
            return;
        }
       onSendMessage(messageText);
        setMessageText("");
    }
    return(
        <div className="chat-input-bar">
            <input type={"text"}
                   placeholder={"Type Message"}
                    value={messageText}
                    onChange={(event)=>setMessageText((event.target.value))}/>
            <button onClick={handleSend}>➤</button>
        </div>
    );
}
export default ChatInput;