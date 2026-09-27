import {Link} from "react-router-dom";
import "./pages.css";
import {useState, useStsrte} from "react";
import {useNavigate} from "react-router-dom";

function JoinChat(){

    const[chatCode,setChatCode]=useState("");
    const [name,setName]=useState("");
    const navigate=useNavigate();

    function handleJoin(){

        if(chatCode.trim() === "" || name.trim()===""){
            return;
        }
        navigate("/Chat-Room",{state:{name,chatCode}});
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