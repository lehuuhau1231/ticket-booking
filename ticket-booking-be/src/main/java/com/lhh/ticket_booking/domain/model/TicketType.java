package com.lhh.ticket_booking.domain.model;

import com.lhh.ticket_booking.infrastructure.persistence.entity.ShowtimeJpaEntity;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TicketType {
    private Long id;
    private Showtime showtime;
    private String name;
    private String description;
    private BigDecimal price;
    private Integer totalCapacity;
}
