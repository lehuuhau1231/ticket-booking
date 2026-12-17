package com.lhh.ticket_booking.infrastructure.persistence.mapper;

import com.lhh.ticket_booking.domain.model.TicketType;
import com.lhh.ticket_booking.infrastructure.persistence.entity.TicketTypeJpaEntity;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface TicketTypePersistenceMapper {
    @Mapping(target = "showtime", ignore = true)
    TicketTypeJpaEntity toEntity(TicketType ticketType);
}
