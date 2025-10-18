package com.examly.springapp.dto;

public class AddFriendRequest {
    private String email;

    public AddFriendRequest() {}

    public AddFriendRequest(String email) {
        this.email = email;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }
}