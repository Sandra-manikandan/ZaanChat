package com.example.ZaanChat.controller;

import com.example.ZaanChat.model.Chat;
import com.example.ZaanChat.service.ChatService;
import org.springframework.http.ResponseEntity;
import com.example.ZaanChat.model.User;
import com.example.ZaanChat.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    private final ChatService chatService;

    public UserController(UserService userService,ChatService chatService) {
        this.userService = userService;
        this.chatService=chatService;
    }

    @PostMapping
    public User createUser(
            @RequestBody User user,
            @RequestParam String chatCode) {

        Chat chat = chatService.findByChatCode(chatCode);

        if (chat == null) {
            throw new RuntimeException("Chat not found");
        }

        return userService.createUser(user, chat);
    }

    @PostMapping("/join")
    public ResponseEntity<User> joinchat(@RequestBody User user,@RequestParam String chatCode){

        Chat chat=chatService.findByChatCode(chatCode);

        if (chat == null) {
            return ResponseEntity.notFound().build();
        }

        User joinedUser = userService.joinChat(user, chat);

        return ResponseEntity.ok(joinedUser);
    }

    @GetMapping("/members")
    public List<User> getMembers(@RequestParam String chatCode){
        return userService.getMembers(chatCode);
    }
}