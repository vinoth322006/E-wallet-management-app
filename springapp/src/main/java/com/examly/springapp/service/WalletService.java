package com.examly.springapp.service;

import com.examly.springapp.model.Transaction;
import com.examly.springapp.model.User;
import com.examly.springapp.model.Wallet;
import com.examly.springapp.repository.TransactionRepository;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.repository.WalletRepository;
import com.examly.springapp.exception.BadRequestException;
import com.examly.springapp.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class WalletService {
    private final WalletRepository walletRepository;
    private final UserRepository userRepository;
    private final TransactionRepository transactionRepository;
    
    @Autowired
    private NotificationService notificationService;

    public WalletService(WalletRepository walletRepository, UserRepository userRepository, 
                        TransactionRepository transactionRepository) {
        this.walletRepository = walletRepository;
        this.userRepository = userRepository;
        this.transactionRepository = transactionRepository;
    }

    public Wallet getWalletByUserEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return walletRepository.findByUser(user)
                .orElseGet(() -> {
                    Wallet wallet = new Wallet();
                    wallet.setUser(user);
                    wallet.setWalletName(user.getUsername() + "'s Wallet");
                    wallet.setBalance(BigDecimal.ZERO);
                    return walletRepository.save(wallet);
                });
    }

    public Wallet getWalletByUserAccountNumber(String accountNumber) {
        User user = userRepository.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with account number: " + accountNumber));
        return walletRepository.findByUser(user)
                .orElseThrow(() -> new ResourceNotFoundException("Wallet not found for user"));
    }

    @Transactional
    public Wallet topUp(String userEmail, BigDecimal amount) {
        if (amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new BadRequestException("Amount must be positive");
        }
        
        Wallet wallet = getWalletByUserEmail(userEmail);
        wallet.setBalance(wallet.getBalance().add(amount));
        walletRepository.save(wallet);
        
        Transaction transaction = new Transaction();
        transaction.setDestinationWallet(wallet);
        transaction.setAmount(amount);
        transaction.setTransactionType(Transaction.TransactionType.DEPOSIT);
        transaction.setTransactionStatus(Transaction.TransactionStatus.SUCCESS);
        transactionRepository.save(transaction);
        
        // Send notification
        notificationService.createNotification(
            wallet.getUser(),
            "Wallet Top-up Successful",
            String.format("Your wallet has been topped up with $%.2f", amount),
            "SUCCESS"
        );
        
        return wallet;
    }

    @Transactional
    public Transaction transferFunds(String senderEmail, String recipientAccountNumber, BigDecimal amount, String expenseCategory, String description, String pin) {
        if (amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new BadRequestException("Amount must be positive");
        }
        
        User sender = userRepository.findByEmail(senderEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Sender not found"));
        
        if (sender.getTransactionPin() == null) {
            throw new BadRequestException("Please set up your transaction PIN first");
        }
        
        if (!sender.getTransactionPin().equals(pin)) {
            throw new BadRequestException("Invalid transaction PIN");
        }
        
        Wallet senderWallet = getWalletByUserEmail(senderEmail);
        Wallet recipientWallet = getWalletByUserAccountNumber(recipientAccountNumber);
        
        if (senderWallet.getBalance().compareTo(amount) < 0) {
            throw new BadRequestException("Insufficient balance");
        }
        
        senderWallet.setBalance(senderWallet.getBalance().subtract(amount));
        recipientWallet.setBalance(recipientWallet.getBalance().add(amount));
        
        walletRepository.save(senderWallet);
        walletRepository.save(recipientWallet);
        
        Transaction transaction = new Transaction();
        transaction.setSourceWallet(senderWallet);
        transaction.setDestinationWallet(recipientWallet);
        transaction.setAmount(amount);
        transaction.setTransactionType(Transaction.TransactionType.TRANSFER);
        transaction.setTransactionStatus(Transaction.TransactionStatus.SUCCESS);
        
        return transactionRepository.save(transaction);
    }

    @Transactional
    public Transaction transferToFriend(String senderEmail, String friendEmail, BigDecimal amount, String expenseCategory, String description, String pin) {
        if (amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new BadRequestException("Amount must be positive");
        }
        
        User sender = userRepository.findByEmail(senderEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Sender not found"));
        
        if (sender.getTransactionPin() == null) {
            throw new BadRequestException("Please set up your transaction PIN first");
        }
        
        if (!sender.getTransactionPin().equals(pin)) {
            throw new BadRequestException("Invalid transaction PIN");
        }
        
        Wallet senderWallet = getWalletByUserEmail(senderEmail);
        Wallet recipientWallet = getWalletByUserEmail(friendEmail);
        
        if (senderWallet.getBalance().compareTo(amount) < 0) {
            throw new BadRequestException("Insufficient balance");
        }
        
        senderWallet.setBalance(senderWallet.getBalance().subtract(amount));
        recipientWallet.setBalance(recipientWallet.getBalance().add(amount));
        
        walletRepository.save(senderWallet);
        walletRepository.save(recipientWallet);
        
        Transaction transaction = new Transaction();
        transaction.setSourceWallet(senderWallet);
        transaction.setDestinationWallet(recipientWallet);
        transaction.setAmount(amount);
        transaction.setTransactionType(Transaction.TransactionType.TRANSFER);
        transaction.setTransactionStatus(Transaction.TransactionStatus.SUCCESS);
        
        return transactionRepository.save(transaction);
    }
    
    public void setTransactionPin(String userEmail, String pin) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        if (pin == null || pin.length() != 4) {
            throw new BadRequestException("PIN must be 4 digits");
        }
        
        user.setTransactionPin(pin);
        userRepository.save(user);
    }
}