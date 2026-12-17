package com.lhh.ticket_booking.application.usecase.user;

import com.lhh.ticket_booking.application.dto.command.LoginCommand;
import com.lhh.ticket_booking.application.dto.result.LoginResult;

public interface LoginUseCase {
    LoginResult login(LoginCommand command);
}
