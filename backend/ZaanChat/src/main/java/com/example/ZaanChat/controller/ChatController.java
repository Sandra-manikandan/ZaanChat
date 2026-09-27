package com.example.ZaanChat.controller;

import com.example.ZaanChat.model.Chat;
import com.example.ZaanChat.service.ChatService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/chats")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping
    public Chat createChat(@RequestBody Chat chat) {
        return chatService.createChat(chat);
    }

    @GetMapping("/{chatCode}")
    public ResponseEntity<Chat> getChatByCode(@PathVariable String chatCode) {

        Chat chat = chatService.findByChatCode(chatCode);

        if (chat == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(chat);
    }
}