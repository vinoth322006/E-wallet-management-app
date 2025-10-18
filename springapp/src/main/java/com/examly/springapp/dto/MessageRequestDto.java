package com.examly.springapp.dto;

public class MessageRequestDto {
    private String receiverEmail;
    private String message;

    public MessageRequestDto() {}

    public MessageRequestDto(String receiverEmail, String message) {
        this.receiverEmail = receiverEmail;
        this.message = message;
    }

    public String getReceiverEmail() {
        return receiverEmail;
    }

    public void setReceiverEmail(String receiverEmail) {
        this.receiverEmail = receiverEmail;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}