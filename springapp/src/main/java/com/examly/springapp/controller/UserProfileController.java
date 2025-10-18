package com.examly.springapp.controller;

import com.examly.springapp.model.User;
import com.examly.springapp.model.UserProfile;
import com.examly.springapp.dto.UserProfileDto;
import com.examly.springapp.service.UserProfileService;
import com.examly.springapp.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "*")
public class UserProfileController {
    
    @Autowired
    private UserProfileService userProfileService;
    
    @Autowired
    private UserService userService;
    
    @GetMapping
    public ResponseEntity<UserProfile> getUserProfile(Authentication authentication) {
        User user = userService.findByEmail(authentication.getName());
        UserProfile profile = userProfileService.getUserProfile(user);
        return ResponseEntity.ok(profile);
    }
    
    @PutMapping
    public ResponseEntity<UserProfile> updateUserProfile(
            @RequestBody UserProfileDto profileDto,
            Authentication authentication) {
        User user = userService.findByEmail(authentication.getName());
        UserProfile updatedProfile = userProfileService.updateUserProfile(user, profileDto);
        return ResponseEntity.ok(updatedProfile);
    }
}