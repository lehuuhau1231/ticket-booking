package com.lhh.ticket_booking.infrastructure.persistence.mapper;

import com.lhh.ticket_booking.domain.model.Showtime;
import com.lhh.ticket_booking.infrastructure.persistence.entity.ShowtimeJpaEntity;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface ShowtimePersistenceMapper {
    @Mapping(target = "event", ignore = true)
    @Mapping(target = "showtimeZones", ignore = true)
    @Mapping(target = "ticketTypes", ignore = true)
    ShowtimeJpaEntity toEntity(Showtime showtime);
}
