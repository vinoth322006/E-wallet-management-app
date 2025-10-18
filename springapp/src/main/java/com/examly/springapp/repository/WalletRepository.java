package com.examly.springapp.repository;

import com.examly.springapp.model.Wallet;
import com.examly.springapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.List;

public interface WalletRepository extends JpaRepository<Wallet, Long> {
    Optional<Wallet> findByUser(User user);
    List<Wallet> findAllByUser(User user);
}