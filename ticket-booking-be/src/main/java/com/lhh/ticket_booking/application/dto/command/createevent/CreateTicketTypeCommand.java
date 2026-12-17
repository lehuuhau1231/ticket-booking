package com.lhh.ticket_booking.application.dto.command.createevent;
import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateTicketTypeCommand {
    private String name;
    private String description;
    private BigDecimal price;
    private Integer totalCapacity;
}
