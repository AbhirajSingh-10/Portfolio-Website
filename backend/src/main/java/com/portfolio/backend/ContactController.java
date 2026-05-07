package com.portfolio.backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Allow requests from the frontend (index.html)
public class ContactController {

    @Autowired
    private ContactMessageRepository repository;

    @PostMapping("/contact")
    public ResponseEntity<Map<String, String>> submitContactForm(@RequestBody ContactRequest request) {
        Map<String, String> response = new HashMap<>();
        try {
            ContactMessage message = new ContactMessage();
            message.setName(request.getName());
            message.setEmail(request.getEmail());
            message.setMessage(request.getMessage());
            
            repository.save(message);
            
            response.put("status", "200");
            response.put("message", "Message saved securely to database.");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("status", "500");
            response.put("message", "Failed to save message: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }
}
