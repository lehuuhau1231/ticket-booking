package com.lhh.ticket_booking.application.dto.result;

import lombok.*;


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SeatTypeResult {
    private Long id;
    private String code;
    private String name;
}
