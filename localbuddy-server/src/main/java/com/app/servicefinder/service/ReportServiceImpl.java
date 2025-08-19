package com.app.servicefinder.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.app.servicefinder.dto.ReportDTO;
import com.app.servicefinder.entity.Customer;
import com.app.servicefinder.entity.Report;
import com.app.servicefinder.entity.ServiceProvider;
import com.app.servicefinder.exception.ApiException;
import com.app.servicefinder.repository.CustomerRepository;
import com.app.servicefinder.repository.ReportRepository;
import com.app.servicefinder.repository.ServiceProviderRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ReportServiceImpl implements ReportService {

    private final ReportRepository reportRepository;
    private final ServiceProviderService providerService;
    private final CustomerRepository customerRepository;
    private final ServiceProviderRepository providerRepository;

    @Override
    public Report fileReport(ReportDTO dto) {
        Customer customer = customerRepository.findById(dto.getCustomerId())
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        ServiceProvider provider = providerRepository.findById(dto.getProviderId())
                .orElseThrow(() -> new RuntimeException("Provider not found"));

        boolean alreadyReported = reportRepository.existsByCustomerAndProvider(customer, provider);
        if (alreadyReported) {
            throw new ApiException("You have already reported this service provider.");
        }

        Report report = Report.builder()
                .customer(customer)
                .provider(provider)
                .reportReason(dto.getReportReason())
                .reportDate(LocalDateTime.now())
                .build();

        Report savedReport = reportRepository.save(report);

        provider.setReportCount(provider.getReportCount() + 1);
        providerRepository.save(provider);

        return savedReport;
    }

    @Override
    public List<Report> getReportsForProvider(Long providerId) {
        ServiceProvider provider = providerService.getById(providerId);
        return reportRepository.findByProvider(provider);
    }
}