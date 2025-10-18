package com.examly.springapp.controller;

import com.examly.springapp.dto.TransferRequest;
import com.examly.springapp.model.Transaction;
import com.examly.springapp.model.User;
import com.examly.springapp.model.Wallet;
import com.examly.springapp.service.UserService;
import com.examly.springapp.service.WalletService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/wallet")
@CrossOrigin(origins = "*")
public class WalletController {
    private final WalletService walletService;
    private final UserService userService;

    public WalletController(WalletService walletService, UserService userService) {
        this.walletService = walletService;
        this.userService = userService;
    }

    @GetMapping
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<Wallet> getWallet(Authentication auth) {
        String email = auth.getName();
        Wallet wallet = walletService.getWalletByUserEmail(email);
        return ResponseEntity.ok(wallet);
    }

    @PostMapping("/top-up")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<Wallet> topUp(@RequestBody Map<String, BigDecimal> request, Authentication auth) {
        String email = auth.getName();
        BigDecimal amount = request.get("amount");
        Wallet wallet = walletService.topUp(email, amount);
        return ResponseEntity.ok(wallet);
    }

    @PostMapping("/transfer")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<Transaction> transfer(@RequestBody TransferRequest request, Authentication auth) {
        String senderEmail = auth.getName();
        Transaction transaction = walletService.transferFunds(senderEmail, request.getRecipientAccountNumber(), request.getAmount(), request.getExpenseCategory(), request.getDescription(), request.getPin());
        return ResponseEntity.ok(transaction);
    }

    @PostMapping("/transfer-to-friend")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<Transaction> transferToFriend(@RequestBody com.examly.springapp.dto.TransferToFriendRequest request, Authentication auth) {
        String senderEmail = auth.getName();
        Transaction transaction = walletService.transferToFriend(senderEmail, request.getFriendEmail(), request.getAmount(), request.getExpenseCategory(), request.getDescription(), request.getPin());
        return ResponseEntity.ok(transaction);
    }
    
    @PostMapping("/set-pin")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<String> setTransactionPin(@RequestBody Map<String, String> request, Authentication auth) {
        String userEmail = auth.getName();
        walletService.setTransactionPin(userEmail, request.get("pin"));
        return ResponseEntity.ok("Transaction PIN set successfully");
    }
}