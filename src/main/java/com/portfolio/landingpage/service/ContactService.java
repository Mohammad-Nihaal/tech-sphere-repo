package com.portfolio.landingpage.service;

import com.portfolio.landingpage.dto.ContactRequest;
import org.springframework.stereotype.Service;

@Service
public class ContactService {

    public void processContact(ContactRequest request) {

        System.out.println();
        System.out.println("==================================");
        System.out.println("NEW CONTACT FORM SUBMISSION");
        System.out.println("==================================");
        System.out.println("Name    : " + request.getName());
        System.out.println("Email   : " + request.getEmail());
        System.out.println("Message : " + request.getMessage());
        System.out.println("==================================");
        System.out.println();
    }
}