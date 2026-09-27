package com.example.ZaanChat.controller;

import com.example.ZaanChat.model.Chat;
import com.example.ZaanChat.model.Message;
import com.example.ZaanChat.model.User;
import com.example.ZaanChat.service.ChatService;
import com.example.ZaanChat.service.MessageService;
import com.example.ZaanChat.service.UserService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/messages")
public class MessageController {

    private final MessageService messageService;
    private final UserService userService;
    private  final ChatService chatService;

    public MessageController(MessageService messageService,UserService userService,ChatService chatService) {

        this.chatService=chatService;
        this.userService=userService;
        this.messageService = messageService;
    }

    @PostMapping
    public Message createMessage(@RequestBody Message message,@RequestParam Long userId,@RequestParam String chatCode) {

        Chat chat = chatService.findByChatCode(chatCode);

        if (chat == null) {
            throw new RuntimeException("Chat not found");
        }



        User user=userService.findUserById(userId);
        if (user == null) {
            throw new RuntimeException("User not found");
        }

        return messageService.createMessage(message, user, chat);
    }
}