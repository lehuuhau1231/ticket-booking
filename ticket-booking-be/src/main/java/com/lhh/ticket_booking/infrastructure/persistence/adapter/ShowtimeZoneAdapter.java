package com.lhh.ticket_booking.infrastructure.persistence.adapter;

import com.lhh.ticket_booking.application.dto.result.EventPriceRangeResult;
import com.lhh.ticket_booking.application.dto.result.ZonePriceResult;
import com.lhh.ticket_booking.domain.repository.ShowtimeSeatRepositoryPort;
import com.lhh.ticket_booking.infrastructure.persistence.repository.SpringDataShowtimeZoneRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class ShowtimeZoneAdapter implements ShowtimeSeatRepositoryPort {
    private final SpringDataShowtimeZoneRepository showtimeSeatRepository;

    @Override
    public List<ZonePriceResult> getZonePriceByShowtimeId(List<Long> showtimeId) {
        return showtimeSeatRepository.getZonePriceByShowtimeId(showtimeId);
    }

    @Override
    public EventPriceRangeResult findPriceRangeByEventId(Long eventId) {
        return showtimeSeatRepository.findPriceRangeByEventId(eventId);
    }
}
