package com.lhh.ticket_booking.presentation.dto.request.CreateEvent;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateShowtimeRequest {
    @NotNull(message = "Base price is required")
    @DecimalMin(value = "0.0", inclusive = false,
            message = "Base price must be greater than 0")
    private BigDecimal basePrice;

    @NotNull(message = "Start time is required")
    @Future(message = "Start time must be in the future")
    private LocalTime startTime;

    @NotNull(message = "End time is required")
    @Future(message = "End time must be in the future")
    private LocalTime endTime;

    @NotBlank(message = "Location name is required")
    private String locationName;

    private List<CreateTicketTypeRequest> ticketTypes;
}
