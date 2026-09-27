package com.example.ZaanChat.repository;

import com.example.ZaanChat.model.Message;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MessageRepository extends JpaRepository<Message, Long> {

}