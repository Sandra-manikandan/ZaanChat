import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

export function createChat(chatCode) {
    console.log("createChat() called with:", chatCode);
    return axios.post(`${API_URL}/chats`, {
        chatCode: chatCode
    });


}

export function createUser(name, email, chatCode) {
    return axios.post(`${API_URL}/users?chatCode=${chatCode}`, {
        name: name,
        email: email
    });
}

export function getChatByCode(chatCode) {
    return axios.get(`${API_URL}/chats/${chatCode}`);
}

export function joinChat(name, chatCode) {
    return axios.post(
        `${API_URL}/users/join?chatCode=${chatCode}`,
        {
            name: name
        }
    );

}

export function sendMessage(message, userId, chatCode) {
    return axios.post(
        `${API_URL}/messages?userId=${userId}&chatCode=${chatCode}`,
        {
            message: message
        }
    );
}
