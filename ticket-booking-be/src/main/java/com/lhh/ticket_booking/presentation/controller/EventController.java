package com.lhh.ticket_booking.presentation.controller;

import com.lhh.ticket_booking.application.dto.command.createevent.CreateEventCommand;
import com.lhh.ticket_booking.application.dto.result.EventDetailResult;
import com.lhh.ticket_booking.application.dto.result.EventSummaryResult;
import com.lhh.ticket_booking.application.dto.result.PageResult;
import com.lhh.ticket_booking.application.dto.result.createevent.CreateEventResult;
import com.lhh.ticket_booking.application.usecase.event.CreateEventUseCase;
import com.lhh.ticket_booking.application.usecase.event.GetEventDetailUseCase;
import com.lhh.ticket_booking.application.usecase.event.GetEventsUseCase;
import com.lhh.ticket_booking.presentation.dto.ApiResponse;

import com.lhh.ticket_booking.presentation.dto.request.CreateEvent.CreateEventRequest;
import com.lhh.ticket_booking.presentation.mapper.EventMapper;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;


@RestController
@RequestMapping("/api/events")
@RequiredArgsConstructor
public class EventController {

    private final GetEventsUseCase getEventsUseCase;
    private final GetEventDetailUseCase getEventDetailUseCase;
    private final EventMapper eventMapper;
    private final CreateEventUseCase createEventUseCase;

    @GetMapping
    public ApiResponse<PageResult<EventSummaryResult>> getEvents(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String category,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        PageResult<EventSummaryResult> result = getEventsUseCase.getEvents(keyword, city, category, page, size);

        return ApiResponse.<PageResult<EventSummaryResult>>builder()
                .code(200)
                .message("Get events successfully")
                .result(result)
                .build();
    }

    @GetMapping("/{id}")
    public ApiResponse<EventDetailResult> getEventById(@PathVariable Long id) {
        EventDetailResult result = getEventDetailUseCase.getEventById(id);

        return ApiResponse.<EventDetailResult>builder()
                .code(200)
                .message("Get event detail successfully")
                .result(result)
                .build();
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ApiResponse<CreateEventResult> createEvent(
            @RequestPart("data") @Valid CreateEventRequest request,
            @RequestPart("poster") MultipartFile poster) {
        CreateEventCommand createEventCommand = eventMapper.toCreateEventCommand(request);

        return ApiResponse.<CreateEventResult>builder()
                .code(201)
                .message("Create event successfully")
                .result(createEventUseCase.createEvent(createEventCommand, poster))
                .build();
    }
}
