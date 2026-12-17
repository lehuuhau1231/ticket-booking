package com.lhh.ticket_booking.application.dto.result;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

import com.lhh.ticket_booking.domain.enums.ShowtimeStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter 
@Setter 
@NoArgsConstructor 
@AllArgsConstructor 
@Builder 
public class ShowtimeSummaryResult {
    private Long id;
    private LocalTime startTime;
    private LocalTime endTime;
    private BigDecimal basePrice;
    private ShowtimeStatus showtimeStatus;
    private String auditoriumName;
    List<ZonePriceResult> seatTypePriceResults;

    public ShowtimeSummaryResult(
            Long id,
            LocalTime startTime,
            LocalTime endTime,
            BigDecimal basePrice,
            ShowtimeStatus showtimeStatus,
            String auditoriumName
    ) {
        this.id = id;
        this.startTime = startTime;
        this.endTime = endTime;
        this.basePrice = basePrice;
        this.showtimeStatus = showtimeStatus;
        this.auditoriumName = auditoriumName;
    }
}