package com.lhh.ticket_booking.domain.model;

import com.lhh.ticket_booking.domain.enums.ShowtimeStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Showtime {
    private Long id;
    private Long eventId;
    private LocalTime startTime;
    private LocalTime endTime;
    private BigDecimal basePrice;
    private String locationName;
    @Builder.Default
    private ShowtimeStatus status = ShowtimeStatus.SCHEDULED;

    private List<TicketType> ticketTypes;
}
