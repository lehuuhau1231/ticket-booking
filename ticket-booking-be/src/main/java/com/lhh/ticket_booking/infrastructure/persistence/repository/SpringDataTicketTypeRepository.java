package com.lhh.ticket_booking.infrastructure.persistence.repository;

import com.lhh.ticket_booking.infrastructure.persistence.entity.TicketTypeJpaEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SpringDataTicketTypeRepository extends JpaRepository<TicketTypeJpaEntity, Long> {
}
