import "./pages.css";
import { createChat,createUser } from "../service/ChatService";
import {useState} from "react";
import {useNavigate} from "react-router-dom";

function CreateChat(){

    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [chatCode, setChatCode] = useState("");
    const navigate = useNavigate();

    async function generateCode(){

        console.log("GENERATE CODE FUNCTION CALLED");
        const code=Math.random().toString(36).substring(2,8).toUpperCase();

        console.log("Generated code:", code);
        setChatCode(code);

        try {
            const chatResponse = await createChat(code);
            console.log("Chat:", chatResponse.data);

            const userResponse = await createUser(name, email,code);
            console.log("User:", userResponse.data);

        } catch (error) {
            console.error(error);
        }


    }

    return(
        <div className={"create-chat-wrapper"}>
            <h1>Create a Chat</h1>
            <form>

                <input type={"text"} placeholder={"Enter Your Name"} value={name} onChange={(event)=>setName(event.target.value)}></input>
                <input type={"text"} placeholder={"Enter Your Email"} value={email} onChange={(event)=>setEmail(event.target.value)}></input>
                <button type="button" onClick={generateCode}>Generate Code</button>

                {chatCode && (
                    <div>
                        <h2>Your Chat Code</h2>
                        <p>{chatCode}</p>

                        <button
                            type="button"
                            onClick={() => navigate("/Join-Chat")}
                        >
                            Go to Join Chat
                        </button>
                    </div>
                )}


            </form>
        </div>
    );
}

export default CreateChat;