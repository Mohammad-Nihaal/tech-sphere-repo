package com.portfolio.landingpage.controller;

import com.portfolio.landingpage.dto.ContactRequest;
import com.portfolio.landingpage.service.ContactService;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @GetMapping("/contact")
    public String test() {
        return "API is working!";
    }

    @PostMapping("/contact")
    public String submitContact(
            @Valid @RequestBody ContactRequest request) {

        contactService.processContact(request);

        return "Message Received Successfully";
    }
}