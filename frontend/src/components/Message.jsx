function Message({sender,message}){
    return(
        <div>
            <strong>{sender}</strong>
            <p>{message}</p>
        </div>
    );
}

export default Message;