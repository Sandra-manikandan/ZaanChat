package com.example.ZaanChat.repository;

import com.example.ZaanChat.model.Chat;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ChatRepository extends JpaRepository<Chat, Long> {

    Optional<Chat> findByChatCode(String chatCode);
}