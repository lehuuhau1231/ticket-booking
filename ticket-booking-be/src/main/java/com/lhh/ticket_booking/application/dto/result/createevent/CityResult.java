package com.lhh.ticket_booking.application.dto.result.createevent;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CityResult {
    private Long id;
    private String name;
    private String code;
}
