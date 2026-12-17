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
@Table(name = "ticket_types")
public class TicketTypeJpaEntity extends BaseJpaEntity{

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "showtime_id")
    private ShowtimeJpaEntity showtime;

    @Column(name = "name", nullable = false, length = 150)
    private String name;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "price", nullable = false, precision = 12, scale = 2)
    private BigDecimal price;

    @Column(name = "total_capacity")
    private Integer totalCapacity;

    @Column(name = "reserved_count")
    private Integer reservedCount;

    @Column(name = "sold_count")
    private Integer soldCount;
}
