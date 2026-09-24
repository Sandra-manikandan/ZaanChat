import {Link} from "react-router-dom";
import "./pages.css";

function ChatRoom(){
    return(
        <div className={"chatroom-wrapper"}>
            <div>
               <h2>Chat Code</h2>
            </div>

            <div>
                <strong>Pavi</strong>
                <p>Hey</p>
            </div>
            <div>
                <input type={"text"} placeholder={"Type Message"}/>
                <button>➤</button>
            </div>
        </div>
    )
}

export default ChatRoom;