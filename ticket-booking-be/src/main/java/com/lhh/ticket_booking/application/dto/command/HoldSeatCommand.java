package com.lhh.ticket_booking.application.dto.command;

import lombok.*;

import java.util.List;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HoldSeatCommand {
    private Long userId;
    private Long showtimeId;
    private List<Long> seatIds;
}
