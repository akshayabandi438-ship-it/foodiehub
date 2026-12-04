//package com.foodiehub.foodiehub.controller;
//
//public class FoodController {
//
//}
package com.foodiehub.foodiehub.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;
import com.foodiehub.foodiehub.entity.Food;
import com.foodiehub.foodiehub.service.FoodService;

@RestController
@RequestMapping("/api/foods")
@CrossOrigin(origins = "*")
public class FoodController {

    private final FoodService foodService;

    public FoodController(FoodService foodService) {
        this.foodService = foodService;
    }

    @GetMapping
    public List<Food> getAllFoods() {
        return foodService.getAllFoods();
    }

    @PostMapping
    public Food addFood(@RequestBody Food food) {
        return foodService.saveFood(food);
    }
}