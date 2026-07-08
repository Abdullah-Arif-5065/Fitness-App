package com.fitness.userservice.services;

import com.fitness.userservice.Model.Users;
import com.fitness.userservice.dto.RegisterRequest;
import com.fitness.userservice.dto.UserResponse;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class UserService {

    private final UserRepository repository;

    public UserResponse register(RegisterRequest request){
        Users users = new Users();

        if (repository.existsByEmail(request.getEmail())){
            UserResponse userResponse = new UserResponse();
            Users existingUser = repository.findByEmail(request.getEmail());

            userResponse.setId(existingUser.getId());
            userResponse.setKeyCloakId(existingUser.getKeyCloakId());
            userResponse.setEmail(existingUser.getEmail());
//        userResponse.setPassword(existingUser.getPassword());
            userResponse.setFirstName(existingUser.getFirstName());
            userResponse.setLastName(existingUser.getLastName());
            userResponse.setCreatedAt(existingUser.getCreatedAt());
            userResponse.setUpdatedAt(existingUser.getUpdatedAt());
            return userResponse;
        }

        users.setFirstName(request.getFirstName());
        users.setLastName(request.getLastName());
        users.setKeyCloakId(request.getKeyCloakId());
        users.setEmail(request.getEmail());
        users.setPassword(request.getPassword());

        Users savedUsers = repository.save(users);
        UserResponse userResponse = new UserResponse();

        userResponse.setId(savedUsers.getId());
        userResponse.setEmail(savedUsers.getEmail());
        userResponse.setKeyCloakId(savedUsers.getKeyCloakId());
//        userResponse.setPassword(savedUsers.getPassword());
        userResponse.setFirstName(savedUsers.getFirstName());
        userResponse.setLastName(savedUsers.getLastName());
        userResponse.setCreatedAt(savedUsers.getCreatedAt());
        userResponse.setUpdatedAt(savedUsers.getUpdatedAt());
        return userResponse;
    }

    public UserResponse getUserProfile(String userId){
        Users users = repository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Invalid user Id"));
        UserResponse userResponse =new UserResponse();
        userResponse.setFirstName(users.getFirstName());
        userResponse.setKeyCloakId(users.getKeyCloakId());
        userResponse.setLastName(users.getLastName());
        userResponse.setEmail(users.getEmail());
        userResponse.setId(users.getId());
        userResponse.setUpdatedAt(users.getUpdatedAt());
        userResponse.setCreatedAt(users.getCreatedAt());
        return userResponse;

    }

    public Boolean existsByUserId(String userId) {
        return repository.existsByKeyCloakId(userId);
    }

    public UserResponse getUserProfileByKeyCloakId(String keyCloakId){
        Users users = repository.findByKeyCloakId(keyCloakId);
        if (users == null){
            throw new RuntimeException("Invalid user Id");
        }
        UserResponse userResponse = new UserResponse();
        userResponse.setId(users.getId());
        userResponse.setFirstName(users.getFirstName());
        userResponse.setKeyCloakId(users.getKeyCloakId());
        userResponse.setLastName(users.getLastName());
        userResponse.setEmail(users.getEmail());
        userResponse.setUpdatedAt(users.getUpdatedAt());
        userResponse.setCreatedAt(users.getCreatedAt());
        return userResponse;
    }
}