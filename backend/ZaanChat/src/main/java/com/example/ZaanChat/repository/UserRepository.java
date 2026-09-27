package com.example.ZaanChat.repository;

import com.example.ZaanChat.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    List<User> findByChatChatCode(String chatCode);

    Optional<User> findByNameAndChatChatCode(String name, String chatCode);
}