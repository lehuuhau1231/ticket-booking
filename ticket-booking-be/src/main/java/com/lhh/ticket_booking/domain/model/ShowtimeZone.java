package com.lhh.ticket_booking.domain.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ShowtimeZone {
    private Long id;
    private Long showtimeId;
    private Long zoneId;
    private BigDecimal price;
    private LocalDateTime holdExpiresAt;
    private Long heldByUserId;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
