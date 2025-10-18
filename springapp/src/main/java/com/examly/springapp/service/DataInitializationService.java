package com.examly.springapp.service;

import com.examly.springapp.model.Role;
import com.examly.springapp.model.Transaction;
import com.examly.springapp.model.User;
import com.examly.springapp.model.Wallet;
import com.examly.springapp.repository.TransactionRepository;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.repository.WalletRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Service
public class DataInitializationService implements CommandLineRunner {
    private final UserRepository userRepository;
    private final WalletRepository walletRepository;
    private final TransactionRepository transactionRepository;
    private final PasswordEncoder passwordEncoder;
    private final AccountNumberService accountNumberService;

    public DataInitializationService(UserRepository userRepository, 
                                   WalletRepository walletRepository,
                                   TransactionRepository transactionRepository,
                                   PasswordEncoder passwordEncoder,
                                   AccountNumberService accountNumberService) {
        this.userRepository = userRepository;
        this.walletRepository = walletRepository;
        this.transactionRepository = transactionRepository;
        this.passwordEncoder = passwordEncoder;
        this.accountNumberService = accountNumberService;
    }

    @Override
    public void run(String... args) throws Exception {
        System.out.println("=== DataInitializationService Running ===");
        System.out.println("Current user count: " + userRepository.count());
        
        if (userRepository.count() == 0) {
            System.out.println("Initializing data...");
            initializeData();
            System.out.println("Data initialization completed. New user count: " + userRepository.count());
        } else {
            System.out.println("Data already exists, skipping initialization");
        }
    }

    private void initializeData() {
        // Create admin user
        User admin = new User();
        admin.setUsername("admin");
        admin.setEmail("admin@gmail.com");
        admin.setPassword(passwordEncoder.encode("admin123"));
        admin.setRole(Role.ADMIN);
        admin.setAccountNumber(accountNumberService.generateUniqueAccountNumber());
        admin = userRepository.save(admin);
        System.out.println("✅ Admin user created: " + admin.getEmail() + " with ID: " + admin.getUserId());

        // Create sample users
        User user1 = new User();
        user1.setUsername("john_doe");
        user1.setEmail("john@example.com");
        user1.setPassword(passwordEncoder.encode("password123"));
        user1.setRole(Role.USER);
        user1.setAccountNumber(accountNumberService.generateUniqueAccountNumber());
        userRepository.save(user1);

        User user2 = new User();
        user2.setUsername("jane_smith");
        user2.setEmail("jane@example.com");
        user2.setPassword(passwordEncoder.encode("password123"));
        user2.setRole(Role.USER);
        user2.setAccountNumber(accountNumberService.generateUniqueAccountNumber());
        userRepository.save(user2);

        // Create wallets for users
        Wallet wallet1 = new Wallet();
        wallet1.setUser(user1);
        wallet1.setWalletName("John's Wallet");
        wallet1.setBalance(new BigDecimal("1500.00"));
        walletRepository.save(wallet1);

        Wallet wallet2 = new Wallet();
        wallet2.setUser(user2);
        wallet2.setWalletName("Jane's Wallet");
        wallet2.setBalance(new BigDecimal("2300.50"));
        walletRepository.save(wallet2);

        // Create sample transactions
        Transaction deposit1 = new Transaction();
        deposit1.setDestinationWallet(wallet1);
        deposit1.setAmount(new BigDecimal("1000.00"));
        deposit1.setTransactionType(Transaction.TransactionType.DEPOSIT);
        deposit1.setTransactionStatus(Transaction.TransactionStatus.SUCCESS);
        deposit1.setTimestamp(LocalDateTime.now().minusDays(5));
        transactionRepository.save(deposit1);

        Transaction deposit2 = new Transaction();
        deposit2.setDestinationWallet(wallet2);
        deposit2.setAmount(new BigDecimal("2000.00"));
        deposit2.setTransactionType(Transaction.TransactionType.DEPOSIT);
        deposit2.setTransactionStatus(Transaction.TransactionStatus.SUCCESS);
        deposit2.setTimestamp(LocalDateTime.now().minusDays(4));
        transactionRepository.save(deposit2);

        Transaction transfer = new Transaction();
        transfer.setSourceWallet(wallet1);
        transfer.setDestinationWallet(wallet2);
        transfer.setAmount(new BigDecimal("500.00"));
        transfer.setTransactionType(Transaction.TransactionType.TRANSFER);
        transfer.setTransactionStatus(Transaction.TransactionStatus.SUCCESS);
        transfer.setTimestamp(LocalDateTime.now().minusDays(2));
        transactionRepository.save(transfer);

        Transaction topup1 = new Transaction();
        topup1.setDestinationWallet(wallet1);
        topup1.setAmount(new BigDecimal("1000.00"));
        topup1.setTransactionType(Transaction.TransactionType.DEPOSIT);
        topup1.setTransactionStatus(Transaction.TransactionStatus.SUCCESS);
        topup1.setTimestamp(LocalDateTime.now().minusDays(1));
        transactionRepository.save(topup1);

        Transaction topup2 = new Transaction();
        topup2.setDestinationWallet(wallet2);
        topup2.setAmount(new BigDecimal("800.50"));
        topup2.setTransactionType(Transaction.TransactionType.DEPOSIT);
        topup2.setTransactionStatus(Transaction.TransactionStatus.SUCCESS);
        topup2.setTimestamp(LocalDateTime.now().minusHours(6));
        transactionRepository.save(topup2);
    }
}