//package com.foodiehub.foodiehub.repository;
//
//public interface FoodRepository {
//
//}
package com.foodiehub.foodiehub.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.foodiehub.foodiehub.entity.Food;

public interface FoodRepository extends JpaRepository<Food, Integer> {

}