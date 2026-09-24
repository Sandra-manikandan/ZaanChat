import { Link } from "react-router-dom";
import "./pages.css";

function CreateChat(){
    return(
        <div className={"create-chat-wrapper"}>
            <h1>Create a Chat</h1>
            <form>

                <input type={"text"} placeholder={"Enter Your Name"}></input>
                <input type={"text"} placeholder={"Enter Your Email"}></input>
                <button>Generate Code</button>
            </form>
        </div>
    );
}

export default CreateChat;