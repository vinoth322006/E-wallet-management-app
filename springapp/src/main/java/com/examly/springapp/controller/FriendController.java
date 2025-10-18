package com.examly.springapp.controller;

import com.examly.springapp.dto.AddFriendRequest;
import com.examly.springapp.model.Friend;
import com.examly.springapp.model.User;
import com.examly.springapp.service.FriendService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/friends")
@CrossOrigin(origins = "*")
public class FriendController {
    private final FriendService friendService;

    public FriendController(FriendService friendService) {
        this.friendService = friendService;
    }

    @PostMapping("/add")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<Friend> addFriend(@RequestBody AddFriendRequest request, Authentication auth) {
        String userEmail = auth.getName();
        Friend friend = friendService.addFriend(userEmail, request.getEmail());
        return ResponseEntity.ok(friend);
    }

    @GetMapping
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<List<User>> getFriends(Authentication auth) {
        String userEmail = auth.getName();
        List<User> friends = friendService.getFriends(userEmail);
        return ResponseEntity.ok(friends);
    }

    @DeleteMapping("/{friendId}")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<Void> removeFriend(@PathVariable Long friendId, Authentication auth) {
        String userEmail = auth.getName();
        friendService.removeFriend(userEmail, friendId);
        return ResponseEntity.ok().build();
    }
}