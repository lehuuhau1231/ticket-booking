package com.lhh.ticket_booking.application.dto.command.createevent;

import lombok.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CreateEventCommand {
    private String category;

    private String description;

    private Integer durationMinutes;

    private LocalDateTime startDate;

    private String title;

    private Long cityId;

    private List<CreateShowtimeCommand> showtimes;
}
