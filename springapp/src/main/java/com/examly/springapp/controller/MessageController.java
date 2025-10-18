package com.examly.springapp.controller;

import com.examly.springapp.dto.SendMessageRequest;
import com.examly.springapp.dto.MessageRequestDto;
import com.examly.springapp.dto.MessageRequestResponse;
import com.examly.springapp.model.Message;
import com.examly.springapp.model.MessageRequest;
import com.examly.springapp.service.MessageService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/messages")
@CrossOrigin(origins = "*")
@PreAuthorize("hasRole('USER')")
public class MessageController {
    private final MessageService messageService;

    public MessageController(MessageService messageService) {
        this.messageService = messageService;
    }

    @PostMapping("/send")
    public ResponseEntity<Message> sendMessage(@RequestBody SendMessageRequest request, Authentication auth) {
        String senderEmail = auth.getName();
        Message message = messageService.sendMessage(senderEmail, request.getReceiverEmail(), request.getContent());
        return ResponseEntity.ok(message);
    }

    @GetMapping("/chat/{friendEmail}")
    public ResponseEntity<List<Message>> getChatMessages(@PathVariable String friendEmail, Authentication auth) {
        String userEmail = auth.getName();
        List<Message> messages = messageService.getChatMessages(userEmail, friendEmail);
        return ResponseEntity.ok(messages);
    }

    @PostMapping("/request")
    public ResponseEntity<MessageRequest> sendMessageRequest(@RequestBody MessageRequestDto request, Authentication auth) {
        String senderEmail = auth.getName();
        MessageRequest messageRequest = messageService.sendMessageRequest(senderEmail, request.getReceiverEmail(), request.getMessage());
        return ResponseEntity.ok(messageRequest);
    }

    @GetMapping("/requests")
    public ResponseEntity<List<MessageRequest>> getPendingMessageRequests(Authentication auth) {
        String userEmail = auth.getName();
        List<MessageRequest> requests = messageService.getPendingMessageRequests(userEmail);
        return ResponseEntity.ok(requests);
    }

    @PostMapping("/requests/respond")
    public ResponseEntity<MessageRequest> respondToMessageRequest(@RequestBody MessageRequestResponse response, Authentication auth) {
        String userEmail = auth.getName();
        MessageRequest request = messageService.respondToMessageRequest(userEmail, response.getRequestId(), response.isAccept());
        return ResponseEntity.ok(request);
    }

    @GetMapping("/can-send/{receiverEmail}")
    public ResponseEntity<Boolean> canSendDirectMessage(@PathVariable String receiverEmail, Authentication auth) {
        String senderEmail = auth.getName();
        boolean canSend = messageService.canSendDirectMessage(senderEmail, receiverEmail);
        return ResponseEntity.ok(canSend);
    }
}