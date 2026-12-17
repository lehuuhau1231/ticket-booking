package com.lhh.ticket_booking.application.dto.result;

import com.lhh.ticket_booking.domain.enums.EventCategory;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EventCategoryResult {
    private String code;
    private String label;

    public static EventCategoryResult toEventCategoryResult(EventCategory eventCategory) {
        return new EventCategoryResult(eventCategory.name(), eventCategory.getLabel());
    }
}
