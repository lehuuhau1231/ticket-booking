package com.lhh.ticket_booking.application.dto.result.createevent;

import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateTicketTypeResult {
    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    private Integer totalCapacity;
}
