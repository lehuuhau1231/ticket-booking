package com.lhh.ticket_booking.application.dto.result.createevent;

import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateShowtimeResult {
    private BigDecimal basePrice;
    private LocalTime startTime;
    private LocalTime endTime;
    private String locationName;
    private List<CreateTicketTypeResult> ticketTypes;
}
