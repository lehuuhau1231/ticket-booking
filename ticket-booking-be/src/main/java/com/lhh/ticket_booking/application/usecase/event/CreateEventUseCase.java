package com.lhh.ticket_booking.application.usecase.event;

import com.lhh.ticket_booking.application.dto.command.createevent.CreateEventCommand;
import com.lhh.ticket_booking.application.dto.result.createevent.CreateEventResult;
import org.springframework.web.multipart.MultipartFile;

public interface CreateEventUseCase {
    CreateEventResult createEvent(CreateEventCommand createEventCommand, MultipartFile poster);
}
