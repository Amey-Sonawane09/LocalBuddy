package com.app.servicefinder.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class AcceptRequestDTO {
    @NotNull
    private Long requestId;
}