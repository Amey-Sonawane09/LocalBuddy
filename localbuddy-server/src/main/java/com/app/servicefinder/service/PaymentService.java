package com.app.servicefinder.service;

import com.stripe.exception.StripeException;
import com.stripe.model.PaymentIntent;

public interface PaymentService {
    PaymentIntent createPaymentIntent(Long amount, String currency, String customerEmail) throws StripeException;
    PaymentIntent createPaymentForServiceRequest(Long serviceRequestId) throws StripeException;
}