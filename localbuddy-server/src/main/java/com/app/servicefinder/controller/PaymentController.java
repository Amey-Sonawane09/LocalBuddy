package com.app.servicefinder.controller;

import com.app.servicefinder.service.PaymentService;
import com.stripe.model.PaymentIntent;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/payment")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/create")
    public String createPayment(@RequestParam Long amount, @RequestParam String currency, @RequestParam String customerEmail) throws Exception {
        PaymentIntent intent = paymentService.createPaymentIntent(amount, currency, customerEmail);
        return intent.getClientSecret(); // Send this to frontend for Stripe.js
    }
}