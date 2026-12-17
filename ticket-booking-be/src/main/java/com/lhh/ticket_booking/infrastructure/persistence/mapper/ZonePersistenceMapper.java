package com.lhh.ticket_booking.infrastructure.persistence.mapper;

import com.lhh.ticket_booking.domain.model.Zone;
import com.lhh.ticket_booking.infrastructure.persistence.entity.ZoneJpaEntity;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface ZonePersistenceMapper {
    ZoneJpaEntity toEntity(Zone zone);
}
