package com.examly.springapp.controller;

import com.examly.springapp.dto.ExpenseRequest;
import com.examly.springapp.dto.ExpenseStatsDto;
import com.examly.springapp.dto.TransactionDetailDto;
import com.examly.springapp.model.Transaction;
import com.examly.springapp.service.TransactionService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = "*")
public class TransactionController {
    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @GetMapping
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<Page<TransactionDetailDto>> getUserTransactions(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "timestamp") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String dateFrom,
            @RequestParam(required = false) String dateTo,
            Authentication auth) {
        
        Sort sort = sortDir.equalsIgnoreCase("desc") ? 
            Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        
        String email = auth.getName();
        Page<TransactionDetailDto> transactions = transactionService.getUserTransactionsWithDetails(
            email, pageable, type, status, dateFrom, dateTo);
        return ResponseEntity.ok(transactions);
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Page<TransactionDetailDto>> getAllTransactions(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "timestamp") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String search) {
        
        Sort sort = sortDir.equalsIgnoreCase("desc") ? 
            Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        
        Page<TransactionDetailDto> transactions = transactionService.getAllTransactionsWithDetails(pageable, type, search);
        return ResponseEntity.ok(transactions);
    }

    @PostMapping("/expense")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<String> addExpense(@RequestBody ExpenseRequest request, Authentication auth) {
        String email = auth.getName();
        transactionService.addExpense(email, request);
        return ResponseEntity.ok("Expense added successfully");
    }

    @GetMapping("/expense-stats")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<ExpenseStatsDto> getExpenseStats(Authentication auth) {
        String email = auth.getName();
        ExpenseStatsDto stats = transactionService.getExpenseStats(email);
        return ResponseEntity.ok(stats);
    }
}