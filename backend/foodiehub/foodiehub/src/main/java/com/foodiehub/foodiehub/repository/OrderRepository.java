package com.foodiehub.foodiehub.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.foodiehub.foodiehub.entity.Order;

public interface OrderRepository extends JpaRepository<Order, Integer> {

}
