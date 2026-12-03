
package com.foodiehub.foodiehub.service;

import org.springframework.stereotype.Service;
import java.util.List;

import com.foodiehub.foodiehub.entity.Order;
import com.foodiehub.foodiehub.repository.OrderRepository;

@Service
public class OrderService {

    private final OrderRepository orderRepository;

    public OrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    public Order saveOrder(Order order) {
        return orderRepository.save(order);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Order getOrderById(Integer id) {
        return orderRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Order not found with ID: " + id)
                );
    }
}