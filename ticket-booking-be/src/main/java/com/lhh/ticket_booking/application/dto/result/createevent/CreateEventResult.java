package com.lhh.ticket_booking.application.dto.result.createevent;

import com.lhh.ticket_booking.application.dto.command.createevent.CreateShowtimeCommand;
import com.lhh.ticket_booking.domain.enums.EventCategory;
import com.lhh.ticket_booking.domain.enums.EventStatus;
import lombok.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateEventResult {
    private CityResult city;
    private List<CreateShowtimeResult> showtimes;
    private String title;
    private String description;
    private String posterUrl;
    private String category;
    private LocalDateTime startDate;
    private Integer durationMinutes;
    private EventStatus status;
    private LocalDateTime createdAt;
}
