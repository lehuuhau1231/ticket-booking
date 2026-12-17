package com.lhh.ticket_booking.infrastructure.persistence.adapter;

import com.lhh.ticket_booking.application.dto.result.EventDetailResult;
import com.lhh.ticket_booking.application.dto.result.EventSummaryResult;
import com.lhh.ticket_booking.application.dto.result.createevent.CreateEventResult;
import com.lhh.ticket_booking.application.port.out.IdGeneratorPort;
import com.lhh.ticket_booking.domain.enums.EventCategory;
import com.lhh.ticket_booking.domain.exception.AppException;
import com.lhh.ticket_booking.domain.exception.ErrorCode;
import com.lhh.ticket_booking.domain.model.Event;
import com.lhh.ticket_booking.domain.model.Showtime;
import com.lhh.ticket_booking.domain.model.Zone;
import com.lhh.ticket_booking.domain.repository.EventRepositoryPort;
import com.lhh.ticket_booking.infrastructure.persistence.entity.*;
import com.lhh.ticket_booking.infrastructure.persistence.mapper.EventPersistenceMapper;
import com.lhh.ticket_booking.infrastructure.persistence.mapper.ShowtimePersistenceMapper;
import com.lhh.ticket_booking.infrastructure.persistence.mapper.TicketTypePersistenceMapper;
import com.lhh.ticket_booking.infrastructure.persistence.mapper.ZonePersistenceMapper;
import com.lhh.ticket_booking.infrastructure.persistence.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
public class EventAdapter implements EventRepositoryPort {
    //Repository
    private final SpringDataEventRepository eventRepository;
    private final SpringDataCityRepository cityRepository;
    private final SpringDataZoneRepository zoneRepository;
    private final SpringDataShowtimeRepository showtimeRepository;
    private final SpringDataShowtimeZoneRepository showtimeZoneRepository;
    private final SpringDataTicketTypeRepository ticketTypeRepository;
    //Mapper
    private final EventPersistenceMapper eventPersistenceMapper;
    private final ShowtimePersistenceMapper showtimePersistenceMapper;
    private final ZonePersistenceMapper zonePersistenceMapper;
    private final TicketTypePersistenceMapper ticketTypePersistenceMapper;

    private final IdGeneratorPort idGeneratorPort;

    @Override
    public Event save(Event event) {
        return null;
    }

    @Override
    public EventDetailResult findByEventId(Long id) {
        return eventRepository.findByEventId(id);
    }

    @Override
    public Page<EventSummaryResult> searchEvents(String keyword, String cityCode, EventCategory category, Pageable pageable) {
        return eventRepository.searchEvents(keyword, cityCode, category, pageable);
    }

    @Override
    public CreateEventResult createEvent(Event event) {
        EventJpaEntity eventJpaEntity = eventPersistenceMapper.toEntity(event);

        CityJpaEntity cityJpaEntity = cityRepository.findById(event.getCityId())
                .orElseThrow(() -> new AppException(ErrorCode.CITY_NOT_FOUND));
        eventJpaEntity.setCity(cityJpaEntity);

        List<ShowtimeJpaEntity> showtimeJpaEntities = new ArrayList<>();
        for(Showtime showtime : event.getShowtimes()) {
            ShowtimeJpaEntity showtimeJpaEntity = showtimePersistenceMapper.toEntity(showtime);

            List<TicketTypeJpaEntity> ticketTypeJpaEntities = showtime.getTicketTypes().stream()
                    .map(ticketType -> {
                        TicketTypeJpaEntity ticketTypeJpaEntity = ticketTypePersistenceMapper.toEntity(ticketType);
                        ticketTypeJpaEntity.setShowtime(showtimeJpaEntity);
                        return ticketTypeJpaEntity;
                    })
                    .toList();

            showtimeJpaEntity.setEvent(eventJpaEntity);
            showtimeJpaEntity.setTicketTypes(ticketTypeJpaEntities);
            showtimeJpaEntities.add(showtimeJpaEntity);
        }

        eventJpaEntity.setShowtimes(showtimeJpaEntities);
        EventJpaEntity savedEvent = eventRepository.save(eventJpaEntity);

        CreateEventResult result = eventPersistenceMapper.toResult(savedEvent);
        result.setCategory(savedEvent.getCategory().getLabel());

        return result;
    }
}
