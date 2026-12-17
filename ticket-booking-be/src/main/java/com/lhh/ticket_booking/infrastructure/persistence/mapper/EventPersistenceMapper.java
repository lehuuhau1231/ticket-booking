package com.lhh.ticket_booking.infrastructure.persistence.mapper;

import com.lhh.ticket_booking.application.dto.result.createevent.CreateEventResult;
import com.lhh.ticket_booking.domain.model.Event;
import com.lhh.ticket_booking.infrastructure.persistence.entity.EventJpaEntity;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface EventPersistenceMapper {
    @Mapping(target = "city", ignore = true)
    @Mapping(target = "showtimes", ignore = true)
    EventJpaEntity toEntity(Event event);

    @Mapping(target = "category", ignore = true)
    CreateEventResult toResult(EventJpaEntity eventJpaEntity);
}
