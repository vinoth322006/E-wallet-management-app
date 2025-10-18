package com.examly.springapp.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
public class Wallet {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long walletId;
  @Column(nullable = false)
  private BigDecimal balance;
  @Column(nullable = false)
  private String walletName;
  @JsonIgnore
  @ManyToOne
  @JoinColumn(name = "user_id")
  private User user;

  public Wallet() {
  }

  public Wallet(Long walletId, BigDecimal balance, String walletName, User user) {
    this.walletId = walletId;
    this.balance = balance;
    this.walletName = walletName;
    this.user = user;
  }

  public Long getWalletId() {
    return walletId;
  }

  public void setWalletId(Long walletId) {
    this.walletId = walletId;
  }

  public BigDecimal getBalance() {
    return balance;
  }

  public void setBalance(BigDecimal balance) {
    this.balance = balance;
  }

  public String getWalletName() {
    return walletName;
  }

  public void setWalletName(String walletName) {
    this.walletName = walletName;
  }

  public User getUser() {
    return user;
  }

  public void setUser(User user) {
    this.user = user;
  }

  @Override
  public String toString() {
    return "Wallet{" + "walletId=" + walletId + ", balance=" + balance + ", walletName='" + walletName + '\''
        + ", user=" + (user != null ? user.getUserId() : null) + '}';
  }
}