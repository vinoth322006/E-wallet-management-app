package com.examly.springapp.service;

import com.examly.springapp.dto.AuthResponse;
import com.examly.springapp.dto.LoginRequest;
import com.examly.springapp.dto.RegisterRequest;
import com.examly.springapp.exception.BadRequestException;
import com.examly.springapp.model.User;
import com.examly.springapp.model.UserProfile;
import com.examly.springapp.model.Wallet;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.repository.UserProfileRepository;
import com.examly.springapp.repository.WalletRepository;
import com.examly.springapp.security.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class AuthService {
    private static final Logger logger = LoggerFactory.getLogger(AuthService.class);
    private final UserRepository userRepository;
    private final UserProfileRepository userProfileRepository;
    private final WalletRepository walletRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AccountNumberService accountNumberService;
    private final NotificationService notificationService;

    public AuthService(UserRepository userRepository, UserProfileRepository userProfileRepository,
                      WalletRepository walletRepository, PasswordEncoder passwordEncoder, JwtUtil jwtUtil,
                      AccountNumberService accountNumberService, NotificationService notificationService) {
        this.userRepository = userRepository;
        this.userProfileRepository = userProfileRepository;
        this.walletRepository = walletRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
        this.accountNumberService = accountNumberService;
        this.notificationService = notificationService;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        try {
            logger.info("Starting registration process for email: {}", request.getEmail());
            
            // Check if email already exists
            if (userRepository.existsByEmail(request.getEmail())) {
                logger.warn("Registration failed: Email already exists - {}", request.getEmail());
                throw new BadRequestException("Email already exists");
            }
            
            // Check if username already exists
            if (userRepository.existsByUsername(request.getUsername())) {
                logger.warn("Registration failed: Username already exists - {}", request.getUsername());
                throw new BadRequestException("Username already exists");
            }

            // Only allow USER role registration
            if (request.getRole() != null && !request.getRole().name().equals("USER")) {
                logger.warn("Registration failed: Only USER role allowed for registration - {}", request.getEmail());
                throw new BadRequestException("Only USER role is allowed for registration");
            }

            // Create new user
            User user = new User();
            user.setUsername(request.getUsername());
            user.setEmail(request.getEmail());
            user.setPassword(passwordEncoder.encode(request.getPassword()));
            user.setRole(com.examly.springapp.model.Role.USER); // Force USER role
            user.setAccountNumber(accountNumberService.generateUniqueAccountNumber());
            
            logger.debug("Saving user to database: {}", request.getEmail());
            user = userRepository.save(user);
            logger.info("User saved successfully with ID: {}", user.getUserId());
            
            // Create user profile
            UserProfile profile = new UserProfile();
            profile.setUser(user);
            profile.setFirstName(request.getFirstName());
            profile.setLastName(request.getLastName());
            profile.setPhone(request.getPhone());
            profile.setAddress(request.getAddress());
            userProfileRepository.save(profile);
            logger.info("User profile created successfully for user: {}", user.getUsername());
            
            // Create wallet for USER role (all registrations are USER role)
            logger.debug("Creating wallet for user: {}", user.getUsername());
            Wallet wallet = new Wallet();
            wallet.setUser(user);
            wallet.setWalletName(user.getUsername() + "'s Wallet");
            wallet.setBalance(BigDecimal.ZERO);
            walletRepository.save(wallet);
            logger.info("Wallet created successfully for user: {}", user.getUsername());
            
            // Send welcome notification
            notificationService.createNotification(
                user,
                "Welcome to E-Wallet Pro!",
                "Your account has been created successfully. Welcome aboard!",
                "SUCCESS"
            );
            
            // Generate JWT token
            logger.debug("Generating JWT token for user: {}", user.getEmail());
            String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());
            
            AuthResponse response = new AuthResponse(token, user.getUserId(), user.getUsername(), user.getEmail(), user.getRole(), user.getAccountNumber());
            logger.info("Registration completed successfully for user: {}", user.getEmail());
            return response;
            
        } catch (BadRequestException e) {
            logger.error("Registration validation error: {}", e.getMessage());
            throw e;
        } catch (Exception e) {
            logger.error("Unexpected error during registration for email: {}", request.getEmail(), e);
            throw new RuntimeException("Registration failed due to internal error", e);
        }
    }

    public AuthResponse login(LoginRequest request) {
        try {
            logger.info("Starting login process for email: {}", request.getEmail());
            System.out.println("=== LOGIN DEBUG ===");
            System.out.println("Login attempt for email: " + request.getEmail());
            System.out.println("Total users in database: " + userRepository.count());
            
            // Find user by email
            User user = userRepository.findByEmail(request.getEmail())
                    .orElseThrow(() -> {
                        logger.warn("Login failed: User not found - {}", request.getEmail());
                        System.out.println("User not found in database for email: " + request.getEmail());
                        return new BadRequestException("Invalid credentials");
                    });
            
            System.out.println("User found: " + user.getEmail() + ", Role: " + user.getRole());
            
            // Verify password
            boolean passwordMatches = passwordEncoder.matches(request.getPassword(), user.getPassword());
            System.out.println("Password matches: " + passwordMatches);
            
            if (!passwordMatches) {
                logger.warn("Login failed: Invalid password for user - {}", request.getEmail());
                System.out.println("Password verification failed for user: " + request.getEmail());
                throw new BadRequestException("Invalid credentials");
            }
            
            System.out.println("Login successful for user: " + user.getEmail());
            
            // Generate JWT token
            logger.debug("Generating JWT token for user: {}", user.getEmail());
            String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());
            
            AuthResponse response = new AuthResponse(token, user.getUserId(), user.getUsername(), user.getEmail(), user.getRole(), user.getAccountNumber());
            logger.info("Login completed successfully for user: {}", user.getEmail());
            return response;
            
        } catch (BadRequestException e) {
            logger.error("Login validation error: {}", e.getMessage());
            throw e;
        } catch (Exception e) {
            logger.error("Unexpected error during login for email: {}", request.getEmail(), e);
            throw new RuntimeException("Login failed due to internal error", e);
        }
    }
    
    public void forgotPassword(String email, String newPassword) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new BadRequestException("User not found with this email"));
        
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
        
        // Send notification
        notificationService.createNotification(
            user,
            "Password Reset",
            "Your password has been reset successfully",
            "SUCCESS"
        );
        
        logger.info("Password reset successfully for user: {}", email);
    }
    
    public void resetPassword(String token, String newPassword) {
        User user = userRepository.findByResetToken(token)
                .orElseThrow(() -> new BadRequestException("Invalid reset token"));
        
        if (user.getResetTokenExpiry().isBefore(LocalDateTime.now())) {
            throw new BadRequestException("Reset token has expired");
        }
        
        user.setPassword(passwordEncoder.encode(newPassword));
        user.setResetToken(null);
        user.setResetTokenExpiry(null);
        userRepository.save(user);
        
        logger.info("Password reset successfully for user: {}", user.getEmail());
    }
}