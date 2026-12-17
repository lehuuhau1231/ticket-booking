package com.lhh.ticket_booking.application.dto.result;

import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EventPriceRangeResult {
    private BigDecimal minPrice;
    private BigDecimal maxPrice;
}
