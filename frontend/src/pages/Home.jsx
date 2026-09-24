import "./pages.css";
import {Link} from "react-router-dom";

function Home(){

    return(
        <div className="ZaanChat-wrapper">
        <h1 className="logo">ZaanChat</h1>
        <div className="card">
        <div className="actions">

                <Link to={"/Create-Chat" } className={"vtn-primary"}>Create Chat</Link>
                <Link to={"/Join-Chat"} className={"btn-secondary"}> Join Chat </Link>
        </div>
        </div>
        </div>
    );
}

export default  Home;