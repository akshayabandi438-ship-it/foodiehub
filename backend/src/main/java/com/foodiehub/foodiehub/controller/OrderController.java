
package com.foodiehub.foodiehub.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.*;

import com.foodiehub.foodiehub.entity.Order;
import com.foodiehub.foodiehub.service.OrderService;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public Order placeOrder(@RequestBody Order order) {
        return orderService.saveOrder(order);
    }

    @GetMapping
    public List<Order> getAllOrders() {
        return orderService.getAllOrders();
    }

    @PutMapping("/{id}/status")
    public Order updateOrderStatus(
            @PathVariable Integer id,
            @RequestBody Map<String, String> request) {

        Order order = orderService.getOrderById(id);
        System.out.println("Updated Status: " + request.get("status"));

        order.setStatus(request.get("status"));

        return orderService.saveOrder(order);
    }
}
