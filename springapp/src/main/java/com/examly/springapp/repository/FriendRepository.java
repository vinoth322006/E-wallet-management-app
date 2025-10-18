package com.examly.springapp.repository;

import com.examly.springapp.model.Friend;
import com.examly.springapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface FriendRepository extends JpaRepository<Friend, Long> {
    
    @Query("SELECT f FROM Friend f WHERE f.user = :user")
    List<Friend> findByUser(@Param("user") User user);
    
    @Query("SELECT f FROM Friend f WHERE f.user = :user AND f.friend = :friend")
    Optional<Friend> findByUserAndFriend(@Param("user") User user, @Param("friend") User friend);
    
    @Query("SELECT CASE WHEN COUNT(f) > 0 THEN true ELSE false END FROM Friend f WHERE f.user = :user AND f.friend = :friend")
    boolean existsByUserAndFriend(@Param("user") User user, @Param("friend") User friend);
    
    void deleteByUserAndFriend(User user, User friend);
}