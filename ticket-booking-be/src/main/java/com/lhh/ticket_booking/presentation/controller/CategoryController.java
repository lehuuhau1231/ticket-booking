package com.lhh.ticket_booking.presentation.controller;

import com.lhh.ticket_booking.application.dto.result.EventCategoryResult;
import com.lhh.ticket_booking.domain.enums.EventCategory;
import com.lhh.ticket_booking.presentation.dto.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
public class CategoryController {
    @GetMapping
    public ApiResponse<List<EventCategoryResult>> getEventCategory() {
        System.out.println("value: " + EventCategory.values());
        List<EventCategoryResult> result = Arrays.stream(EventCategory.values())
                .map(EventCategoryResult::toEventCategoryResult).toList();

        return ApiResponse.<List<EventCategoryResult>>builder()
                .code(200)
                .message("Get Event category successfully")
                .result(result)
                .build();
    }
}
