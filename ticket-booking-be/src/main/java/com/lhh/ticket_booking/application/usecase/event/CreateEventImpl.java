package com.lhh.ticket_booking.application.usecase.event;

import com.lhh.ticket_booking.application.dto.command.createevent.CreateEventCommand;
import com.lhh.ticket_booking.application.dto.command.createevent.CreateZoneCommand;
import com.lhh.ticket_booking.application.dto.result.createevent.CreateEventResult;
import com.lhh.ticket_booking.application.port.out.IdGeneratorPort;
import com.lhh.ticket_booking.application.usecase.CloudinaryService;
import com.lhh.ticket_booking.domain.enums.EventCategory;
import com.lhh.ticket_booking.domain.model.Event;
import com.lhh.ticket_booking.domain.model.Showtime;
import com.lhh.ticket_booking.domain.model.TicketType;
import com.lhh.ticket_booking.domain.model.Zone;
import com.lhh.ticket_booking.domain.repository.EventRepositoryPort;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CreateEventImpl implements CreateEventUseCase{
    private final IdGeneratorPort idGeneratorPort;
    private final CloudinaryService cloudinaryService;
    private final EventRepositoryPort eventRepositoryPort;

    @Transactional
    public CreateEventResult createEvent(CreateEventCommand createEventCommand, MultipartFile poster) {
        String posterUrl = cloudinaryService.uploadImage(poster, "posters");
        EventCategory eventCategory = EventCategory.valueOf(createEventCommand.getCategory());

        Event event = Event.builder()
                .id(idGeneratorPort.generateId())
                .category(eventCategory)
                .description(createEventCommand.getDescription())
                .durationMinutes(createEventCommand.getDurationMinutes())
                .startDate(createEventCommand.getStartDate())
                .title(createEventCommand.getTitle())
                .cityId(createEventCommand.getCityId())
                .posterUrl(posterUrl)
                .build();


        List<Showtime> showtimes = new ArrayList<>();
        createEventCommand.getShowtimes().forEach(s -> {
            Showtime showtime =  Showtime.builder()
                    .id(idGeneratorPort.generateId())
                    .basePrice(s.getBasePrice())
                    .startTime(s.getStartTime())
                    .endTime(s.getEndTime())
                    .locationName(s.getLocationName())
                    .build();

            List<TicketType> ticketTypes = new ArrayList<>();
            s.getTicketTypes().forEach(t -> {
                TicketType ticketType = TicketType.builder()
                        .id(idGeneratorPort.generateId())
                        .name(t.getName())
                        .description(t.getDescription())
                        .totalCapacity(t.getTotalCapacity())
                        .price(t.getPrice())
                        .showtime(showtime)
                        .build();

                ticketTypes.add(ticketType);
            });

            showtime.setTicketTypes(ticketTypes);
            showtimes.add(showtime);
        });

        event.setShowtimes(showtimes);
        return eventRepositoryPort.createEvent(event);
    }
}
