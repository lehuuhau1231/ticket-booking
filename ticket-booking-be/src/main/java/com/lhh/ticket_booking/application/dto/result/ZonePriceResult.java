package com.lhh.ticket_booking.application.dto.result;

import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ZonePriceResult {
    private Long showtimeId;
    private BigDecimal price;
    private String zoneName;
    private Integer totalSlot;
    private Integer availableSlot;
}
