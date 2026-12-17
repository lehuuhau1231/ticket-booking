package com.lhh.ticket_booking.domain.repository;

import com.lhh.ticket_booking.application.dto.result.EventPriceRangeResult;
import com.lhh.ticket_booking.application.dto.result.ZonePriceResult;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ShowtimeSeatRepositoryPort {
    List<ZonePriceResult> getZonePriceByShowtimeId(List<Long> showtimeId);
    EventPriceRangeResult findPriceRangeByEventId(@Param("eventId") Long eventId);
}
