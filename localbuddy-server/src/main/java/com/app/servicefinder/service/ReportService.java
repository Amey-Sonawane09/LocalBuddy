package com.app.servicefinder.service;

import java.util.List;

import com.app.servicefinder.dto.ReportDTO;
import com.app.servicefinder.entity.Report;

public interface ReportService {
    Report fileReport(ReportDTO dto);
    List<Report> getReportsForProvider(Long providerId);
}
