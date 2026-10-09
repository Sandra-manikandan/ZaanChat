package com.example.ZaanChat.websocket;

import java.io.IOException;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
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

            // 1. User joins a chat
            if ("JOIN".equals(type)) {
                if (!data.hasNonNull("chatCode")) {
                    System.out.println("JOIN failed: missing chat code");
                    return;
                }
                String chatCode = data.get("chatCode")
                        .asText().trim().toUpperCase();
                if (chatCode.isEmpty()) {
                    System.out.println("JOIN failed: empty chat code");
                    return;
                }

                // Remove the session from its previous chat
                String previousChat = sessionChats.get(session);
                if (previousChat != null) {
                    Set<WebSocketSession> previousSessions =
                            chatSessions.get(previousChat);
                    if (previousSessions != null) {
                        previousSessions.remove(session);
                        if (previousSessions.isEmpty()) {
                            chatSessions.remove(previousChat);
                        }
                    }
                }

                // Add the session to the requested chat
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
            // 2. User sends a message
            else if ("MESSAGE".equals(type)) {
                if (!data.hasNonNull("message")
                        || !data.hasNonNull("sender")) {
                    System.out.println(
                            "MESSAGE failed: sender or message is missing"
                    );
                    return;
                }
                String chatMessage = data.get("message").asText();
                String sender = data.get("sender").asText().trim();
                if (sender.isEmpty() || chatMessage.trim().isEmpty()) {
                    System.out.println("MESSAGE failed: empty sender or message");
                    return;
                }

                String chatCode = sessionChats.get(session);
                if (chatCode == null) {
                    System.out.println(
                            "Message rejected: session has not joined a chat"
                    );
                    return;
                }

                Set<WebSocketSession> sessions = chatSessions.get(chatCode);
                if (sessions == null || sessions.isEmpty()) {
                    System.out.println("No connected users in chat: " + chatCode);
                    return;
                }

                // Send sender name and message together as JSON
                String response = objectMapper.writeValueAsString(
                        Map.of(
                                "sender", sender,
                                "message", chatMessage
                        )
                );

                // Create outgoing message for all chat members
                TextMessage outgoingMessage = new TextMessage(response);
                for (WebSocketSession chatSession : sessions) {
                    if (chatSession != null && chatSession.isOpen()) {
                        try {
                            synchronized (chatSession) {
                                chatSession.sendMessage(outgoingMessage);
                            }
                            System.out.println(
                                    "Message sent to session: "
                                            + chatSession.getId()
                            );
                        } catch (IOException e) {
                            System.err.println(
                                    "Failed to send to session "
                                            + chatSession.getId()
                                            + ": " + e.getMessage()
                            );
                        }
                    }
                }
            }
            else {
                System.out.println("Unknown message type: " + type);
            }
        } catch (Exception e) {
            System.err.println(
                    "Error processing WebSocket message: " + e.getMessage()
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
                    chatSessions.remove(chatCode);
                }
            }
        }
        System.out.println("WebSocket disconnected: " + session.getId());
    }
}