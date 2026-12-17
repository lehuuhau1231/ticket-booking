package com.lhh.ticket_booking.infrastructure.persistence.repository;

import com.lhh.ticket_booking.application.dto.result.EventPriceRangeResult;
import com.lhh.ticket_booking.application.dto.result.ZonePriceResult;
import com.lhh.ticket_booking.infrastructure.persistence.entity.ShowtimeZoneJpaEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface SpringDataShowtimeZoneRepository extends JpaRepository<ShowtimeZoneJpaEntity, Long> {
    @Query("""
        SELECT new com.lhh.ticket_booking.application.dto.result.ZonePriceResult(
            sz.showtime.id, z.price, z.name, z.capacity, sz.availableSlot)
        FROM ShowtimeZoneJpaEntity sz
        JOIN sz.zone z
        WHERE sz.showtime.id IN :showtimeId
    """)
    List<ZonePriceResult> getZonePriceByShowtimeId(@Param("showtimeId") List<Long> showtimeId);

    @Query("""
        SELECT new com.lhh.ticket_booking.application.dto.result.EventPriceRangeResult(MIN(z.price), MAX(z.price))
        FROM ShowtimeZoneJpaEntity ss
        JOIN ss.showtime s
        JOIN ss.zone z
        WHERE s.event.id = :eventId
    """)
    EventPriceRangeResult findPriceRangeByEventId(@Param("eventId") Long eventId);
}
