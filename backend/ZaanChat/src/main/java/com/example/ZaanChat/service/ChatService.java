package com.example.ZaanChat.service;

import com.example.ZaanChat.model.Chat;
import com.example.ZaanChat.repository.ChatRepository;
import org.springframework.stereotype.Service;

@Service
public class ChatService {

    private final ChatRepository chatRepository;

    public ChatService(ChatRepository chatRepository) {
        this.chatRepository = chatRepository;
    }

    public Chat createChat(Chat chat) {
        return chatRepository.save(chat);
    }

    public Chat findByChatCode(String chatCode) {
        return chatRepository.findByChatCode(chatCode)
                .orElse(null);
    }
}