//package com.foodiehub.foodiehub.service;
//
//public class FoodService {
//
//}
package com.foodiehub.foodiehub.service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.foodiehub.foodiehub.entity.Food;
import com.foodiehub.foodiehub.repository.FoodRepository;

@Service
public class FoodService {

    private final FoodRepository foodRepository;

    public FoodService(FoodRepository foodRepository) {
        this.foodRepository = foodRepository;
    }

    public List<Food> getAllFoods() {
        return foodRepository.findAll();
    }

    public Food saveFood(Food food) {
        return foodRepository.save(food);
    }
}