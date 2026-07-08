package com.fitness.userservice.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class UserResponse {
    private String Id;
    private String firstName;
    private String lastName;
    private String email;
    private String keyCloakId;
//    private String password;
//    private UserRole role = UserRole.USER;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
