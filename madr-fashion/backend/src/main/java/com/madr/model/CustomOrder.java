package com.madr.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "custom_orders")
@Data
public class CustomOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(name = "design_image", length = 500)
    @JsonProperty("designImage")
    private String designImage;

    @Column(name = "custom_text", length = 500)
    @JsonProperty("customText")
    private String customText;

    private String size;
    private String color;

    @Column(name = "created_at")
    @JsonProperty("createdAt")
    private LocalDateTime createdAt = LocalDateTime.now();
}
