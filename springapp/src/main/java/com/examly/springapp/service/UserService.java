package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.User;
import com.examly.springapp.model.Wallet;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.repository.WalletRepository;
import com.examly.springapp.repository.TransactionRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final WalletRepository walletRepository;
    private final TransactionRepository transactionRepository;

    public UserService(UserRepository userRepository, WalletRepository walletRepository, TransactionRepository transactionRepository) {
        this.userRepository = userRepository;
        this.walletRepository = walletRepository;
        this.transactionRepository = transactionRepository;
    }

    public Page<User> getAllUsers(Pageable pageable, String search, String role) {
        if (search != null && !search.trim().isEmpty() && role != null && !role.trim().isEmpty()) {
            return userRepository.findByUsernameContainingIgnoreCaseAndRole(
                search.trim(), 
                com.examly.springapp.model.Role.valueOf(role.toUpperCase()), 
                pageable
            );
        } else if (search != null && !search.trim().isEmpty()) {
            return userRepository.findByUsernameContainingIgnoreCase(search.trim(), pageable);
        } else if (role != null && !role.trim().isEmpty()) {
            return userRepository.findByRole(
                com.examly.springapp.model.Role.valueOf(role.toUpperCase()), 
                pageable
            );
        }
        return userRepository.findAll(pageable);
    }

    public Page<User> getAllUsers(Pageable pageable, String search) {
        return getAllUsers(pageable, search, null);
    }

    public User getUserById(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
    }

    public User findByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }

    @Transactional
    public void changeUserRole(Long userId, String newRole) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
        
        try {
            if ("ADMIN".equals(newRole)) {
                user.setRole(com.examly.springapp.model.Role.ADMIN);
            } else if ("USER".equals(newRole)) {
                user.setRole(com.examly.springapp.model.Role.USER);
            } else {
                throw new IllegalArgumentException("Invalid role: " + newRole);
            }
            
            userRepository.save(user);
        } catch (Exception e) {
            throw new RuntimeException("Failed to change user role: " + e.getMessage(), e);
        }
    }

    @Transactional
    public void deleteUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
        
        try {
            // Get user's wallets
            List<Wallet> userWallets = walletRepository.findAllByUser(user);
            
            // Delete transactions related to user's wallets first
            for (Wallet wallet : userWallets) {
                transactionRepository.deleteBySourceWallet(wallet);
                transactionRepository.deleteByDestinationWallet(wallet);
            }
            
            // Delete wallets explicitly
            walletRepository.deleteAll(userWallets);
            
            // Finally delete the user
            userRepository.deleteById(userId);
        } catch (Exception e) {
            throw new RuntimeException("Failed to delete user: " + e.getMessage(), e);
        }
    }

    public List<User> getAllUsersForFriends() {
        return userRepository.findAll();
    }
}
                                                                                                                                                                    