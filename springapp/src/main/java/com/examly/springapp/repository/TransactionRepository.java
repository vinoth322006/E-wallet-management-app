package com.examly.springapp.repository;

import com.examly.springapp.model.Transaction;
import com.examly.springapp.model.Wallet;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    Page<Transaction> findBySourceWalletOrDestinationWallet(Wallet sourceWallet, Wallet destinationWallet, Pageable pageable);
    
    void deleteBySourceWallet(Wallet sourceWallet);
    void deleteByDestinationWallet(Wallet destinationWallet);
    void deleteBySourceWalletOrDestinationWallet(Wallet sourceWallet, Wallet destinationWallet);
    
    Page<Transaction> findBySourceWalletOrDestinationWalletAndTransactionType(
            Wallet sourceWallet, Wallet destinationWallet, Transaction.TransactionType type, Pageable pageable);
    
    Page<Transaction> findByTransactionType(Transaction.TransactionType type, Pageable pageable);
    
    @Query("SELECT t FROM Transaction t WHERE " +
           "(t.sourceWallet.user.username LIKE %:search% OR " +
           "t.destinationWallet.user.username LIKE %:search% OR " +
           "t.sourceWallet.user.email LIKE %:search% OR " +
           "t.destinationWallet.user.email LIKE %:search%)")
    Page<Transaction> findByUserSearch(@Param("search") String search, Pageable pageable);
    
    @Query("SELECT t FROM Transaction t WHERE " +
           "t.transactionType = :type AND " +
           "(t.sourceWallet.user.username LIKE %:search% OR " +
           "t.destinationWallet.user.username LIKE %:search% OR " +
           "t.sourceWallet.user.email LIKE %:search% OR " +
           "t.destinationWallet.user.email LIKE %:search%)")
    Page<Transaction> findByTypeAndUserSearch(@Param("type") Transaction.TransactionType type, 
                                             @Param("search") String search, Pageable pageable);
    
    List<Transaction> findBySourceWalletAndTransactionType(Wallet sourceWallet, Transaction.TransactionType type);
    
    List<Transaction> findByTimestampBetween(java.time.LocalDateTime start, java.time.LocalDateTime end);
    
    List<Transaction> findTop5ByOrderByTimestampDesc();
    
    List<Transaction> findTop10BySourceWalletOrDestinationWalletOrderByTimestampDesc(Wallet sourceWallet, Wallet destinationWallet);
    
    List<Transaction> findTop10BySourceWalletOrDestinationWalletAndTransactionTypeOrderByTimestampDesc(
        Wallet sourceWallet, Wallet destinationWallet, Transaction.TransactionType transactionType);
    

}