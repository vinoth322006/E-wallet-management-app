package com.examly.springapp.service;

import com.examly.springapp.model.Friend;
import com.examly.springapp.model.Message;
import com.examly.springapp.model.MessageRequest;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.MessageRepository;
import com.examly.springapp.repository.MessageRequestRepository;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.repository.FriendRepository;
import com.examly.springapp.exception.BadRequestException;
import com.examly.springapp.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class MessageService {
    private final MessageRepository messageRepository;
    private final MessageRequestRepository messageRequestRepository;
    private final UserRepository userRepository;
    private final FriendRepository friendRepository;

    public MessageService(MessageRepository messageRepository, MessageRequestRepository messageRequestRepository, 
                         UserRepository userRepository, FriendRepository friendRepository) {
        this.messageRepository = messageRepository;
        this.messageRequestRepository = messageRequestRepository;
        this.userRepository = userRepository;
        this.friendRepository = friendRepository;
    }

    @Transactional
    public Message sendMessage(String senderEmail, String receiverEmail, String content) {
        User sender = userRepository.findByEmail(senderEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Sender not found"));
        
        User receiver = userRepository.findByEmail(receiverEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Receiver not found"));

        // Check if they are mutual friends
        boolean senderHasReceiver = friendRepository.existsByUserAndFriend(sender, receiver);
        boolean receiverHasSender = friendRepository.existsByUserAndFriend(receiver, sender);
        
        if (!senderHasReceiver || !receiverHasSender) {
            // Send as message request instead
            MessageRequest messageRequest = new MessageRequest(sender, receiver, content);
            messageRequestRepository.save(messageRequest);
            
            // Return a dummy message to indicate it was sent as request
            Message dummyMessage = new Message(sender, receiver, content);
            dummyMessage.setId(-1L);
            return dummyMessage;
        }

        Message message = new Message(sender, receiver, content);
        return messageRepository.save(message);
    }


    @Transactional
    public MessageRequest sendMessageRequest(String senderEmail, String receiverEmail, String message) {
        User sender = userRepository.findByEmail(senderEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Sender not found"));
        
        User receiver = userRepository.findByEmail(receiverEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Receiver not found"));

        if (friendRepository.existsByUserAndFriend(sender, receiver)) {
            throw new BadRequestException("You are already friends with this user");
        }

        if (messageRequestRepository.existsBySenderAndReceiverAndStatus(sender, receiver, MessageRequest.RequestStatus.PENDING)) {
            throw new BadRequestException("You already have a pending message request to this user");
        }

        MessageRequest messageRequest = new MessageRequest(sender, receiver, message);
        return messageRequestRepository.save(messageRequest);
    }

    public List<MessageRequest> getPendingMessageRequests(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        return messageRequestRepository.findByReceiverAndStatusOrderByCreatedAtDesc(user, MessageRequest.RequestStatus.PENDING);
    }

    @Transactional
    public MessageRequest respondToMessageRequest(String userEmail, Long requestId, boolean accept) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        MessageRequest request = messageRequestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Message request not found"));

        if (!request.getReceiver().equals(user)) {
            throw new BadRequestException("You can only respond to your own message requests");
        }

        if (request.getStatus() != MessageRequest.RequestStatus.PENDING) {
            throw new BadRequestException("This message request has already been responded to");
        }

        request.setStatus(accept ? MessageRequest.RequestStatus.ACCEPTED : MessageRequest.RequestStatus.DECLINED);
        request.setRespondedAt(LocalDateTime.now());
        
        if (accept) {
            // Create mutual friendship when message request is accepted
            if (!friendRepository.existsByUserAndFriend(request.getReceiver(), request.getSender())) {
                Friend friendship = new Friend(request.getReceiver(), request.getSender());
                friendRepository.save(friendship);
            }
        }
        
        return messageRequestRepository.save(request);
    }

    public List<Message> getChatMessages(String userEmail, String friendEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        User friend = userRepository.findByEmail(friendEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Friend not found"));

        if (!friendRepository.existsByUserAndFriend(user, friend)) {
            throw new BadRequestException("You can only view messages with friends");
        }

        return messageRepository.findChatMessages(user, friend);
    }

    public boolean canSendDirectMessage(String senderEmail, String receiverEmail) {
        User sender = userRepository.findByEmail(senderEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Sender not found"));
        
        User receiver = userRepository.findByEmail(receiverEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Receiver not found"));

        return friendRepository.existsByUserAndFriend(sender, receiver);
    }
}