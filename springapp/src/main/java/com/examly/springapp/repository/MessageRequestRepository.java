package com.examly.springapp.repository;

import com.examly.springapp.model.MessageRequest;
import com.examly.springapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface MessageRequestRepository extends JpaRepository<MessageRequest, Long> {
    
    List<MessageRequest> findByReceiverAndStatusOrderByCreatedAtDesc(User receiver, MessageRequest.RequestStatus status);
    
    Optional<MessageRequest> findBySenderAndReceiver(User sender, User receiver);
    
    boolean existsBySenderAndReceiverAndStatus(User sender, User receiver, MessageRequest.RequestStatus status);
}