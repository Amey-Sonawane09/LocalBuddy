package com.app.servicefinder.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.app.servicefinder.entity.Customer;
import com.app.servicefinder.entity.ServiceProvider;
import com.app.servicefinder.entity.ServiceRequest;
import com.app.servicefinder.exception.ApiException;
import com.app.servicefinder.repository.ServiceRequestRepository;
import com.stripe.Stripe;
import com.stripe.exception.StripeException;
import com.stripe.model.PaymentIntent;
import com.stripe.param.PaymentIntentCreateParams;

import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {
    private final ServiceRequestRepository serviceRequestRepository;
    private final EmailService emailService;

    @Value("${stripe.secret.key}")
    private String stripeSecretKey;

    @PostConstruct
    public void init() {
        Stripe.apiKey = stripeSecretKey;
    }

    @Override
    public PaymentIntent createPaymentIntent(Long amount, String currency, String customerEmail) throws com.stripe.exception.StripeException {
        PaymentIntentCreateParams params = PaymentIntentCreateParams.builder()
                .setAmount(amount) // amount in smallest currency unit (e.g., paise/cents)
                .setCurrency(currency)
                .setReceiptEmail(customerEmail)
                .build();
        return PaymentIntent.create(params);
    }

    @Override
    public PaymentIntent createPaymentForServiceRequest(Long serviceRequestId) throws StripeException {
        ServiceRequest request = serviceRequestRepository.findById(serviceRequestId)
                .orElseThrow(() -> new ApiException("Service request not found"));
        ServiceProvider provider = request.getProvider();
        Customer customer = request.getCustomer();
        Long amount = provider.getServiceAmount();
        String currency = "inr"; // or fetch from provider/service
        String customerEmail = customer.getUser().getEmail();

        PaymentIntentCreateParams params = PaymentIntentCreateParams.builder()
                .setAmount(100L * amount) // Convert to smallest currency unit (e.g., paise for INR)
                .setCurrency(currency)
                .setReceiptEmail(customerEmail)
                .build();
        PaymentIntent intent = PaymentIntent.create(params);

        // Send email notification to customer
        String message = "Hi " + customer.getUser().getName() + ",\n\n"
                + "Your service request has been accepted by " + provider.getUser().getName() + ".\n"
                + "Please complete your payment of ₹" + amount + " to proceed.\n"
                + "Payment Link (for testing): https://dashboard.stripe.com/test/payments/" + intent.getId() + "\n\n"
                + "Thank you for using LocalBuddy!";
        emailService.sendEmail(customerEmail, "Payment Required for Your Service Request", message);

        return intent;
    }
}
