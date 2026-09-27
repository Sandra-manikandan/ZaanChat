package com.example.ZaanChat.repository;

import com.example.ZaanChat.model.Chat;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ChatRepository extends JpaRepository<Chat, Long> {

}