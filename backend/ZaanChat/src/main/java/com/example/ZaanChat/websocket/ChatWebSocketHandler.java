package com.example.ZaanChat.websocket;

import java.io.IOException;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

public class ChatWebSocketHandler extends TextWebSocketHandler {

    private final Map<String, Set<WebSocketSession>> chatSessions =
            new ConcurrentHashMap<>();

    private final Map<WebSocketSession, String> sessionChats =
            new ConcurrentHashMap<>();

    private final ObjectMapper objectMapper = new ObjectMapper();


    @Override
    public void afterConnectionEstablished(WebSocketSession session) {
        System.out.println("WebSocket connected: " + session.getId());
    }


    @Override
    protected void handleTextMessage(
            WebSocketSession session,
            TextMessage message) {

        try {

            JsonNode data = objectMapper.readTree(message.getPayload());

            if (data == null || !data.hasNonNull("type")) {
                System.out.println("Invalid message: missing type");
                return;
            }

            String type = data.get("type").asText();


            // Handle a user joining a chat
            if (type.equals("JOIN")) {

                if (!data.hasNonNull("chatCode")) {
                    System.out.println("JOIN failed: missing chat code");
                    return;
                }

                String chatCode = data.get("chatCode").asText().trim();

                if (chatCode.isEmpty()) {
                    System.out.println("JOIN failed: empty chat code");
                    return;
                }

                // Remove session from its previous chat, if any
                String previousChat = sessionChats.get(session);

                if (previousChat != null) {

                    Set<WebSocketSession> previousSessions =
                            chatSessions.get(previousChat);

                    if (previousSessions != null) {
                        previousSessions.remove(session);
                    }
                }

                // Add session to the requested chat
                chatSessions.computeIfAbsent(
                        chatCode,
                        key -> ConcurrentHashMap.newKeySet()
                ).add(session);

                sessionChats.put(session, chatCode);

                System.out.println(
                        "User joined chat: " + chatCode
                                + " | Connected users: "
                                + chatSessions.get(chatCode).size()
                );
            }


            // Handle a message sent by a user
            else if (type.equals("MESSAGE")) {

                if (!data.hasNonNull("message")
                        || !data.hasNonNull("sender")) {

                    System.out.println(
                            "MESSAGE failed: sender or message is missing"
                    );
                    return;
                }

                String chatMessage = data.get("message").asText();
                String sender = data.get("sender").asText();

                String chatCode = sessionChats.get(session);

                System.out.println("MESSAGE RECEIVED: " + chatMessage);
                System.out.println("MESSAGE SENDER: " + sender);
                System.out.println("MESSAGE CHAT CODE: " + chatCode);

                if (chatCode == null) {
                    System.out.println(
                            "Message rejected: user has not joined a chat"
                    );
                    return;
                }

                Set<WebSocketSession> sessions = chatSessions.get(chatCode);

                if (sessions == null || sessions.isEmpty()) {
                    System.out.println(
                            "No connected users in chat: " + chatCode
                    );
                    return;
                }

                // Create a JSON message containing sender and message
                String response = objectMapper.writeValueAsString(
                        Map.of(
                                "sender", sender,
                                "message", chatMessage
                        )
                );

                TextMessage outgoingMessage = new TextMessage(response);

                // Broadcast only to users in this chat
                for (WebSocketSession chatSession : sessions) {

                    if (chatSession.isOpen()) {

                        try {
                            chatSession.sendMessage(outgoingMessage);

                            System.out.println(
                                    "Message sent to session: "
                                            + chatSession.getId()
                            );

                        } catch (IOException e) {
                            System.out.println(
                                    "Failed to send to session: "
                                            + chatSession.getId()
                            );
                        }
                    }
                }
            }


            else {
                System.out.println("Unknown message type: " + type);
            }

        } catch (Exception e) {
            System.out.println(
                    "Error processing WebSocket message: "
                            + e.getMessage()
            );
        }
    }


    // Remove disconnected sessions
    @Override
    public void afterConnectionClosed(
            WebSocketSession session,
            CloseStatus status) {

        String chatCode = sessionChats.remove(session);

        if (chatCode != null) {

            Set<WebSocketSession> sessions = chatSessions.get(chatCode);

            if (sessions != null) {

                sessions.remove(session);

                if (sessions.isEmpty()) {
                    chatSessions.remove(chatCode, sessions);
                }
            }
        }

        System.out.println("WebSocket disconnected: " + session.getId());
    }
}