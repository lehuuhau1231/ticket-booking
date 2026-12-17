package com.lhh.ticket_booking.application.usecase.city;

import com.lhh.ticket_booking.application.dto.result.CityResult;

import java.util.List;

public interface GetCitiesUseCase {
    List<CityResult> getCities();
}
