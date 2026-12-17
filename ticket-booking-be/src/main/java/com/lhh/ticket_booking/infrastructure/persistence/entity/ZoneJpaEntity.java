package com.lhh.ticket_booking.infrastructure.persistence.entity;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
@Entity
@Table(name = "zones")
public class ZoneJpaEntity extends BaseJpaEntity {

    @Column(name = "name", nullable = false, length = 100)
    private String name;

    @Column(name = "color", length = 20)
    private String color;

    @Column(name = "capacity")
    private Integer capacity;

    @Column(columnDefinition = "TEXT")
    private String coordinates;

    @Column(name = "price", nullable = false, precision = 12, scale = 2)
    private BigDecimal price;
}
