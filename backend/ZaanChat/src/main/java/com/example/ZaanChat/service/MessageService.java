package com.example.ZaanChat.service;

import com.example.ZaanChat.model.Chat;
import com.example.ZaanChat.model.Message;
import com.example.ZaanChat.model.User;
import com.example.ZaanChat.repository.MessageRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class MessageService {

    private final MessageRepository messageRepository;

    public MessageService(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    public Message createMessage(Message message, User user, Chat chat) {

        message.setUser(user);
        message.setChat(chat);
        message.setSentAt(LocalDateTime.now());

        return messageRepository.save(message);
    }
}