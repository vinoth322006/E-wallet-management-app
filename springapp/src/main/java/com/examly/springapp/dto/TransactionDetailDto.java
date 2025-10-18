package com.examly.springapp.dto;

import com.examly.springapp.model.Transaction;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public class TransactionDetailDto {
    private Long transactionId;
    private BigDecimal amount;
    private LocalDateTime timestamp;
    private Transaction.TransactionType transactionType;
    private Transaction.TransactionStatus transactionStatus;
    private Transaction.ExpenseCategory expenseCategory;
    private String description;
    
    // Source wallet details
    private Long sourceWalletId;
    private String sourceWalletName;
    private String sourceUserName;
    private String sourceAccountNumber;
    
    // Destination wallet details
    private Long destinationWalletId;
    private String destinationWalletName;
    private String destinationUserName;
    private String destinationAccountNumber;

    public TransactionDetailDto() {}

    public TransactionDetailDto(Transaction transaction) {
        this.transactionId = transaction.getTransactionId();
        this.amount = transaction.getAmount();
        this.timestamp = transaction.getTimestamp();
        this.transactionType = transaction.getTransactionType();
        this.transactionStatus = transaction.getTransactionStatus();
        this.expenseCategory = transaction.getExpenseCategory();
        this.description = transaction.getDescription();
        
        if (transaction.getSourceWallet() != null) {
            this.sourceWalletId = transaction.getSourceWallet().getWalletId();
            this.sourceWalletName = transaction.getSourceWallet().getWalletName();
            if (transaction.getSourceWallet().getUser() != null) {
                this.sourceUserName = transaction.getSourceWallet().getUser().getUsername();
                this.sourceAccountNumber = transaction.getSourceWallet().getUser().getAccountNumber();
            }
        }
        
        if (transaction.getDestinationWallet() != null) {
            this.destinationWalletId = transaction.getDestinationWallet().getWalletId();
            this.destinationWalletName = transaction.getDestinationWallet().getWalletName();
            if (transaction.getDestinationWallet().getUser() != null) {
                this.destinationUserName = transaction.getDestinationWallet().getUser().getUsername();
                this.destinationAccountNumber = transaction.getDestinationWallet().getUser().getAccountNumber();
            }
        }
    }

    // Getters and setters
    public Long getTransactionId() {
        return transactionId;
    }

    public void setTransactionId(Long transactionId) {
        this.transactionId = transactionId;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public void setAmount(BigDecimal amount) {
        this.amount = amount;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }

    public Transaction.TransactionType getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(Transaction.TransactionType transactionType) {
        this.transactionType = transactionType;
    }

    public Transaction.TransactionStatus getTransactionStatus() {
        return transactionStatus;
    }

    public void setTransactionStatus(Transaction.TransactionStatus transactionStatus) {
        this.transactionStatus = transactionStatus;
    }

    public Long getSourceWalletId() {
        return sourceWalletId;
    }

    public void setSourceWalletId(Long sourceWalletId) {
        this.sourceWalletId = sourceWalletId;
    }

    public String getSourceWalletName() {
        return sourceWalletName;
    }

    public void setSourceWalletName(String sourceWalletName) {
        this.sourceWalletName = sourceWalletName;
    }

    public String getSourceUserName() {
        return sourceUserName;
    }

    public void setSourceUserName(String sourceUserName) {
        this.sourceUserName = sourceUserName;
    }

    public String getSourceAccountNumber() {
        return sourceAccountNumber;
    }

    public void setSourceAccountNumber(String sourceAccountNumber) {
        this.sourceAccountNumber = sourceAccountNumber;
    }

    public Long getDestinationWalletId() {
        return destinationWalletId;
    }

    public void setDestinationWalletId(Long destinationWalletId) {
        this.destinationWalletId = destinationWalletId;
    }

    public String getDestinationWalletName() {
        return destinationWalletName;
    }

    public void setDestinationWalletName(String destinationWalletName) {
        this.destinationWalletName = destinationWalletName;
    }

    public String getDestinationUserName() {
        return destinationUserName;
    }

    public void setDestinationUserName(String destinationUserName) {
        this.destinationUserName = destinationUserName;
    }

    public String getDestinationAccountNumber() {
        return destinationAccountNumber;
    }

    public void setDestinationAccountNumber(String destinationAccountNumber) {
        this.destinationAccountNumber = destinationAccountNumber;
    }

    public Transaction.ExpenseCategory getExpenseCategory() {
        return expenseCategory;
    }

    public void setExpenseCategory(Transaction.ExpenseCategory expenseCategory) {
        this.expenseCategory = expenseCategory;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}