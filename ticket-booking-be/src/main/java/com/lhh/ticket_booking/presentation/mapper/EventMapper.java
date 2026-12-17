package com.lhh.ticket_booking.presentation.mapper;

import com.lhh.ticket_booking.application.dto.command.createevent.CreateEventCommand;
import com.lhh.ticket_booking.presentation.dto.request.CreateEvent.CreateEventRequest;
import org.mapstruct.Mapper;

import com.lhh.ticket_booking.application.dto.result.EventSummaryResult;
import com.lhh.ticket_booking.application.dto.result.ShowtimeSummaryResult;
import com.lhh.ticket_booking.presentation.dto.response.EventSummaryResponse;
import com.lhh.ticket_booking.presentation.dto.response.ShowtimeResponse;

@Mapper(componentModel = "spring")
public interface EventMapper {
    CreateEventCommand toCreateEventCommand(CreateEventRequest request);
}
