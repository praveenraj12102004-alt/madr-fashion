package com.madr.controller;

import com.madr.model.CustomOrder;
import com.madr.repository.CustomOrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/custom-orders")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class CustomOrderController {
    private final CustomOrderRepository customOrderRepository;

    @PostMapping
    public ResponseEntity<CustomOrder> createOrder(@RequestBody CustomOrder order) {
        return ResponseEntity.ok(customOrderRepository.save(order));
    }

    @GetMapping
    public ResponseEntity<List<CustomOrder>> getAllOrders() {
        return ResponseEntity.ok(customOrderRepository.findAll());
    }
}
