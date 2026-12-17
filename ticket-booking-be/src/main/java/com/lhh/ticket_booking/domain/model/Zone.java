package com.lhh.ticket_booking.domain.model;

import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Zone {
    private Long id;
    private String name;
    private String color;
    private Integer capacity;
    private String coordinates;
    private BigDecimal price;
}
