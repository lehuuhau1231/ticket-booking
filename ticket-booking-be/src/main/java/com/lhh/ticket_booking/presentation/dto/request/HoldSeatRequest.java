package com.lhh.ticket_booking.presentation.dto.request;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HoldSeatRequest {
    @NotNull(message = "Showtime ID cannot be null")
    @Positive(message = "Showtime ID must greater than zero")
    private Long showtimeId;

    @NotNull(message = "Seat ID cannot be null")
    private List<Long> seatIds;
}
