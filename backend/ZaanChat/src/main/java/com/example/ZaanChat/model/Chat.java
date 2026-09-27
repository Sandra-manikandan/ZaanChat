package com.example.ZaanChat.model;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name="chat")
public class Chat {

    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;

    @Column(nullable=false,unique=true)
    private String chatCode;

    private LocalDateTime createdAt;

    public Chat(){
    }

    public Long getId(){
        return id;
    }

    public String getChatCode(){
        return chatCode;
    }

    public void setChatCode(String chatCode){
        this.chatCode=chatCode;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

}