package com.lhh.ticket_booking.presentation.mapper;

import com.lhh.ticket_booking.application.dto.command.LoginCommand;
import com.lhh.ticket_booking.application.dto.command.RegisterUserCommand;
import com.lhh.ticket_booking.presentation.dto.request.AuthRequest;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface AuthMapper {
    RegisterUserCommand toRegisterUserCommand(AuthRequest authRequest);
    LoginCommand toLoginCommand(AuthRequest authRequest);
}
