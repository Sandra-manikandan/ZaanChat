import {Link} from "react-router-dom";
import "./pages.css";

function JoinChat(){
    return(
        <div className={"join-chat-wrapper"}>
            <h1>Join Chat</h1>
            <div>
            <input type={"text"} placeholder={"Enter Code"}/>
            <button>Join</button>
            </div>
        </div>
    );
}
export default JoinChat;