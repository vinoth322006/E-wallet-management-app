package com.examly.springapp.service;

import com.examly.springapp.dto.ExpenseRequest;
import com.examly.springapp.dto.ExpenseStatsDto;
import com.examly.springapp.dto.TransactionDetailDto;
import com.examly.springapp.model.Transaction;
import com.examly.springapp.model.User;
import com.examly.springapp.model.Wallet;
import com.examly.springapp.repository.TransactionRepository;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.repository.WalletRepository;
import com.examly.springapp.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class TransactionService {
    private final TransactionRepository transactionRepository;
    private final WalletRepository walletRepository;
    private final UserRepository userRepository;
    
    @Autowired
    private NotificationService notificationService;

    public TransactionService(TransactionRepository transactionRepository, 
                             WalletRepository walletRepository,
                             UserRepository userRepository) {
        this.transactionRepository = transactionRepository;
        this.walletRepository = walletRepository;
        this.userRepository = userRepository;
    }

    public Page<Transaction> getUserTransactions(String userEmail, Pageable pageable, String type) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Wallet wallet = walletRepository.findByUser(user)
                .orElseThrow(() -> new ResourceNotFoundException("Wallet not found"));
        
        if (type != null && !type.trim().isEmpty()) {
            Transaction.TransactionType transactionType = Transaction.TransactionType.valueOf(type.toUpperCase());
            return transactionRepository.findBySourceWalletOrDestinationWalletAndTransactionType(
                    wallet, wallet, transactionType, pageable);
        }
        
        // Get all transactions and filter out EXPENSE type
        Page<Transaction> allTransactions = transactionRepository.findBySourceWalletOrDestinationWallet(wallet, wallet, pageable);
        List<Transaction> filteredTransactions = allTransactions.getContent().stream()
                .filter(t -> t.getTransactionType() != Transaction.TransactionType.EXPENSE)
                .collect(Collectors.toList());
        return new PageImpl<>(filteredTransactions, pageable, filteredTransactions.size());
    }

    public Page<Transaction> getAllTransactions(Pageable pageable, String type, String search) {
        if (type != null && !type.trim().isEmpty() && search != null && !search.trim().isEmpty()) {
            Transaction.TransactionType transactionType = Transaction.TransactionType.valueOf(type.toUpperCase());
            return transactionRepository.findByTypeAndUserSearch(transactionType, search.trim(), pageable);
        } else if (type != null && !type.trim().isEmpty()) {
            Transaction.TransactionType transactionType = Transaction.TransactionType.valueOf(type.toUpperCase());
            return transactionRepository.findByTransactionType(transactionType, pageable);
        } else if (search != null && !search.trim().isEmpty()) {
            return transactionRepository.findByUserSearch(search.trim(), pageable);
        }
        
        return transactionRepository.findAll(pageable);
    }

    public Page<TransactionDetailDto> getUserTransactionsWithDetails(String userEmail, Pageable pageable, String type) {
        Page<Transaction> transactions = getUserTransactions(userEmail, pageable, type);
        return transactions.map(TransactionDetailDto::new);
    }

    public Page<TransactionDetailDto> getUserTransactionsWithDetails(String userEmail, Pageable pageable, 
            String type, String status, String dateFrom, String dateTo) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Wallet wallet = walletRepository.findByUser(user)
                .orElseThrow(() -> new ResourceNotFoundException("Wallet not found"));
        
        List<Transaction> allTransactions = transactionRepository.findBySourceWalletOrDestinationWallet(wallet, wallet);
        if (allTransactions == null) allTransactions = new ArrayList<>();
        
        // Filter transactions based on parameters
        List<Transaction> filteredTransactions = allTransactions.stream()
                .filter(t -> t.getTransactionType() != Transaction.TransactionType.EXPENSE)
                .filter(t -> type == null || type.trim().isEmpty() || 
                           t.getTransactionType().toString().equalsIgnoreCase(type))
                .filter(t -> status == null || status.trim().isEmpty() || 
                           t.getTransactionStatus().toString().equalsIgnoreCase(status))
                .filter(t -> {
                    if (dateFrom == null || dateFrom.trim().isEmpty()) return true;
                    try {
                        LocalDateTime fromDate = LocalDateTime.parse(dateFrom + "T00:00:00");
                        return t.getTimestamp().isAfter(fromDate) || t.getTimestamp().isEqual(fromDate);
                    } catch (Exception e) {
                        return true;
                    }
                })
                .filter(t -> {
                    if (dateTo == null || dateTo.trim().isEmpty()) return true;
                    try {
                        LocalDateTime toDate = LocalDateTime.parse(dateTo + "T23:59:59");
                        return t.getTimestamp().isBefore(toDate) || t.getTimestamp().isEqual(toDate);
                    } catch (Exception e) {
                        return true;
                    }
                })
                .sorted((t1, t2) -> t2.getTimestamp().compareTo(t1.getTimestamp()))
                .collect(Collectors.toList());
        
        // Manual pagination
        int totalElements = filteredTransactions.size();
        int start = (int) pageable.getOffset();
        int end = Math.min(start + pageable.getPageSize(), totalElements);
        List<Transaction> pageContent = start < totalElements ? 
                filteredTransactions.subList(start, end) : new ArrayList<>();
        
        Page<Transaction> transactionPage = new PageImpl<>(pageContent, pageable, totalElements);
        return transactionPage.map(TransactionDetailDto::new);
    }

    public Page<TransactionDetailDto> getAllTransactionsWithDetails(Pageable pageable, String type, String search) {
        Page<Transaction> transactions = getAllTransactions(pageable, type, search);
        return transactions.map(TransactionDetailDto::new);
    }

    @Transactional
    public void addExpense(String userEmail, ExpenseRequest request) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Wallet wallet = walletRepository.findByUser(user)
                .orElseThrow(() -> new ResourceNotFoundException("Wallet not found"));
        
        Transaction expense = new Transaction();
        expense.setSourceWallet(wallet);
        expense.setAmount(request.getAmount());
        expense.setTransactionType(Transaction.TransactionType.EXPENSE);
        expense.setTransactionStatus(Transaction.TransactionStatus.SUCCESS);
        expense.setExpenseCategory(request.getCategory());
        expense.setDescription(request.getDescription());
        
        transactionRepository.save(expense);
        
        // Send notification
        notificationService.createNotification(
            user,
            "Expense Recorded",
            String.format("Expense of $%.2f recorded for %s", request.getAmount(), request.getCategory()),
            "INFO"
        );
    }

    public ExpenseStatsDto getExpenseStats(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Wallet wallet = walletRepository.findByUser(user)
                .orElseThrow(() -> new ResourceNotFoundException("Wallet not found"));
        
        List<Transaction> expenses = transactionRepository.findBySourceWalletAndTransactionType(
                wallet, Transaction.TransactionType.EXPENSE);
        
        ExpenseStatsDto stats = new ExpenseStatsDto();
        
        BigDecimal total = expenses.stream()
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        stats.setTotalExpenses(total);
        
        Map<String, BigDecimal> categoryBreakdown = expenses.stream()
                .collect(Collectors.groupingBy(
                        t -> t.getExpenseCategory() != null ? t.getExpenseCategory().toString() : "OTHER",
                        Collectors.reducing(BigDecimal.ZERO, Transaction::getAmount, BigDecimal::add)
                ));
        stats.setCategoryBreakdown(categoryBreakdown);
        
        Map<String, BigDecimal> monthlyExpenses = expenses.stream()
                .collect(Collectors.groupingBy(
                        t -> t.getTimestamp().format(DateTimeFormatter.ofPattern("yyyy-MM")),
                        Collectors.reducing(BigDecimal.ZERO, Transaction::getAmount, BigDecimal::add)
                ));
        stats.setMonthlyExpenses(monthlyExpenses);
        
        return stats;
    }
}