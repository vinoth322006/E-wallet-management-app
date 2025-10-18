package com.examly.springapp.service;

import com.examly.springapp.repository.UserRepository;
import org.springframework.stereotype.Service;
import java.security.SecureRandom;

@Service
public class AccountNumberService {
    
    private final UserRepository userRepository;
    private final SecureRandom random = new SecureRandom();
    
    public AccountNumberService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
    
    public String generateUniqueAccountNumber() {
        String accountNumber;
        do {
            accountNumber = generateAccountNumber();
        } while (userRepository.existsByAccountNumber(accountNumber));
        
        return accountNumber;
    }
    
    private String generateAccountNumber() {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 12; i++) {
            sb.append(random.nextInt(10));
        }
        return sb.toString();
    }
}