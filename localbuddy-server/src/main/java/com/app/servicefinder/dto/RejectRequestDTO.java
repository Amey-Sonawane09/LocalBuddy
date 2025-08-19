package com.app.servicefinder.dto;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RejectRequestDTO {
    @NotNull
    private Long requestId;

    @NotBlank
    private String reason;
}