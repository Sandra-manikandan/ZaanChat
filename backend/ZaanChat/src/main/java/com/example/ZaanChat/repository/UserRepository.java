package com.example.ZaanChat.repository;

import com.example.ZaanChat.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {

}