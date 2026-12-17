package com.lhh.ticket_booking.application.dto.command.createevent;

import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateZoneCommand {
    private Integer capacity;
    private BigDecimal price;
    private String coordinates;
    private String name;
}
