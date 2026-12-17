package com.lhh.ticket_booking.application.usecase.user;

import com.lhh.ticket_booking.application.dto.command.RegisterUserCommand;

public interface RegisterUserUseCase {
    void register(RegisterUserCommand command);
}
