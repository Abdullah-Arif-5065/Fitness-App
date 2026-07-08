package com.fitness.aiservice.service;

import com.fitness.aiservice.model.Recomendation;
import com.fitness.aiservice.repository.RecomendationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RecomendationService {
    private final RecomendationRepository repository;

    public Recomendation getActivityRecomendation(String activityId){
        return repository.findByActivityId(activityId).
                orElseThrow(() -> new RuntimeException("Activity Not Found: " +activityId));
    }
    
    public List<Recomendation> getUserRecomendation(String userId){
        return repository.findByUserId(userId) ;
    }
}
