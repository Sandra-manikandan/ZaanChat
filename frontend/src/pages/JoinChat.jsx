import {Link} from "react-router-dom";
import "./pages.css";
import {useState} from "react";
import {useNavigate} from "react-router-dom";
import { getChatByCode,joinChat } from "../service/ChatService";

function JoinChat(){

    const[chatCode,setChatCode]=useState("");
    const [name,setName]=useState("");
    const navigate=useNavigate();

   async function handleJoin(){

        if(chatCode.trim() === "" || name.trim()===""){
            return;
        }

        try{

            const response=await getChatByCode(chatCode);
            console.log("Chat found:", response.data);

            const userResponse = await joinChat(name, chatCode);

            console.log("User joined:", userResponse.data);
            navigate("/Chat-Room",{state:{name,chatCode,userId:userResponse.data.id}});
        }
        catch (error) {
            console.error("Chat not found:", error);
            alert("Invalid chat code");
        }
    }
    return(
        <div className={"join-chat-wrapper"}>
            <h1>Join Chat</h1>
            <div>
            <input type={"text"} placeholder={"Enter Code"} value={chatCode} onChange={(event)=>setChatCode(event.target.value)}/>
                <input type={"text"} placeholder={"Enter Name"} value={name} onChange={(event)=> setName(event.target.value)}/>
            <button onClick={handleJoin}>Join</button>
            </div>
        </div>
    );
}
export default JoinChat;