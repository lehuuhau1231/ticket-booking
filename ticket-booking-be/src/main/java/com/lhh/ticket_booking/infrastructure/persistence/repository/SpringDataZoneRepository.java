package com.lhh.ticket_booking.infrastructure.persistence.repository;

import com.lhh.ticket_booking.infrastructure.persistence.entity.ZoneJpaEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SpringDataZoneRepository extends JpaRepository<ZoneJpaEntity, Long> {
}
