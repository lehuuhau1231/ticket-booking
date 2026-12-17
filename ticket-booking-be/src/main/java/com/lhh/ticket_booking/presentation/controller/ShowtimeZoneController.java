package com.lhh.ticket_booking.presentation.controller;

import com.lhh.ticket_booking.infrastructure.security.SpringSecurityCurrentUserAdapter;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/showtime-zone")
@RequiredArgsConstructor
public class ShowtimeZoneController {
    private final SpringSecurityCurrentUserAdapter springSecurityCurrentUserAdapter;
}
