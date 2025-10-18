package com.examly.springapp.service;

import com.examly.springapp.model.Friend;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.FriendRepository;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.exception.BadRequestException;
import com.examly.springapp.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class FriendService {
    private final FriendRepository friendRepository;
    private final UserRepository userRepository;
    
    @Autowired
    private NotificationService notificationService;

    public FriendService(FriendRepository friendRepository, UserRepository userRepository) {
        this.friendRepository = friendRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public Friend addFriend(String userEmail, String friendEmail) {
        if (userEmail.equals(friendEmail)) {
            throw new BadRequestException("Cannot add yourself as friend");
        }

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        User friend = userRepository.findByEmail(friendEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Friend not found with email: " + friendEmail));

        if (friendRepository.existsByUserAndFriend(user, friend)) {
            throw new BadRequestException("User is already in your list");
        }

        // Create one-way friendship (user can see friend, but friend doesn't see user yet)
        Friend friendship = new Friend(user, friend);
        Friend savedFriendship = friendRepository.save(friendship);
        
        // Only notify the user who added
        notificationService.createNotification(
            user,
            "User Added",
            "You added " + friend.getUsername() + " to your list",
            "SUCCESS"
        );
        
        return savedFriendship;
    }

    public List<User> getFriends(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        return friendRepository.findByUser(user)
                .stream()
                .map(Friend::getFriend)
                .collect(Collectors.toList());
    }

    @Transactional
    public void removeFriend(String userEmail, Long friendId) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        User friend = userRepository.findById(friendId)
                .orElseThrow(() -> new ResourceNotFoundException("Friend not found"));

        friendRepository.deleteByUserAndFriend(user, friend);
        friendRepository.deleteByUserAndFriend(friend, user);
    }

    public boolean areFriends(String userEmail, String friendEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        User friend = userRepository.findByEmail(friendEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Friend not found"));

        return friendRepository.existsByUserAndFriend(user, friend);
    }
}