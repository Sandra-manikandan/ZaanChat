package com.example.ZaanChat.service;

import com.example.ZaanChat.model.User;
import com.example.ZaanChat.model.Chat;
import com.example.ZaanChat.repository.UserRepository;
import org.springframework.stereotype.Service;


import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User createUser(User user,Chat chat) {

        user.setChat(chat);
        user.setJoinedAt(LocalDateTime.now());
        return userRepository.save(user);
    }

    public User joinChat(User user, Chat chat) {

        Optional<User> existingUser =
                userRepository.findByNameAndChatChatCode(
                        user.getName(),
                        chat.getChatCode()
                );

        if (existingUser.isPresent()) {
            return existingUser.get();
        }

        user.setChat(chat);
        user.setJoinedAt(LocalDateTime.now());

        return userRepository.save(user);
    }

    public List<User> getMembers(String chatCode){
        return userRepository.findByChatChatCode(chatCode);
    }

    public User findUserByNameAndChat(String name, String chatCode) {

        return userRepository
                .findByNameAndChatChatCode(name, chatCode)
                .orElse(null);
    }
    public User findUserById(Long userId) {
        return userRepository.findById(userId).orElse(null);
    }


}