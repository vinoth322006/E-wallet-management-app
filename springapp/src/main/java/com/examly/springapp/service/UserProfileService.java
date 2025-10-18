package com.examly.springapp.service;

import com.examly.springapp.model.User;
import com.examly.springapp.model.UserProfile;
import com.examly.springapp.dto.UserProfileDto;
import com.examly.springapp.repository.UserProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;

@Service
public class UserProfileService {
    
    @Autowired
    private UserProfileRepository userProfileRepository;
    
    public UserProfile getUserProfile(User user) {
        return userProfileRepository.findByUser(user)
                .orElseGet(() -> createDefaultProfile(user));
    }
    
    public UserProfile updateUserProfile(User user, UserProfileDto profileDto) {
        UserProfile profile = getUserProfile(user);
        profile.setFirstName(profileDto.getFirstName());
        profile.setLastName(profileDto.getLastName());
        profile.setPhone(profileDto.getPhone());
        profile.setAddress(profileDto.getAddress());
        profile.setUpdatedAt(LocalDateTime.now());
        return userProfileRepository.save(profile);
    }
    
    private UserProfile createDefaultProfile(User user) {
        UserProfile profile = new UserProfile();
        profile.setUser(user);
        return userProfileRepository.save(profile);
    }
}