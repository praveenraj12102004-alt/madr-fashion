package com.madr.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "products")
@Data
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private BigDecimal price;

    // Bug fix: Ensure JSON field is camelCase "imageUrl" not "image_url"
    @Column(name = "image_url", length = 500)
    @JsonProperty("imageUrl")
    private String imageUrl;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String color;

    private String category = "T-Shirt";

    // Bug fix: Ensure JSON field is camelCase "isNewArrival" not "new_arrival"
    @Column(name = "is_new_arrival")
    @JsonProperty("isNewArrival")
    private Boolean isNewArrival = false;

    // Bug fix: Ensure JSON field is camelCase "isBestSeller" not "best_seller"
    @Column(name = "is_best_seller")
    @JsonProperty("isBestSeller")
    private Boolean isBestSeller = false;

    @Column(name = "created_at")
    @JsonProperty("createdAt")
    private LocalDateTime createdAt = LocalDateTime.now();
}
