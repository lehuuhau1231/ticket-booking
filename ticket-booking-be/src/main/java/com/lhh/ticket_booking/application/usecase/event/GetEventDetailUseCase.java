package com.lhh.ticket_booking.application.usecase.event;

import com.lhh.ticket_booking.application.dto.result.EventDetailResult;

public interface GetEventDetailUseCase {
    EventDetailResult getEventById(Long id);
}
