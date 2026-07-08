package com.fitness.userservice.services;

import com.fitness.userservice.Model.Users;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<Users, String> {
    Boolean existsByEmail(String email);

    boolean existsById(String userId);

    Boolean existsByKeyCloakId(String userId);

    Users findByEmail(@NotBlank(message = "enter your email") @Email(regexp = "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$", message = "Invalid email") String email);

    Users findByKeyCloakId(String keyCloakId);
}