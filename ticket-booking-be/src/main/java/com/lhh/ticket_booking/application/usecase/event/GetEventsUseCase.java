package com.lhh.ticket_booking.application.usecase.event;

import com.lhh.ticket_booking.application.dto.result.EventSummaryResult;
import com.lhh.ticket_booking.application.dto.result.PageResult;

public interface GetEventsUseCase {
    PageResult<EventSummaryResult> getEvents(String keyword, String city, String category, int page, int size);
}
