import "../pages/pages.css"
import {Link} from "react-router-dom";

function MemberList({members}){
    return(
        <div className="member-dropdown">
            {members.map((member)=>(
                <p key={member.id}>
                {member.name}
                </p>
            ))}
        </div>
    );
}

export default MemberList;