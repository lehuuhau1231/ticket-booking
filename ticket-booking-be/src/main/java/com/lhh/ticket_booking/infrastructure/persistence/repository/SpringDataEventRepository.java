package com.lhh.ticket_booking.infrastructure.persistence.repository;

import com.lhh.ticket_booking.application.dto.result.EventDetailResult;
import com.lhh.ticket_booking.application.dto.result.EventSummaryResult;
import com.lhh.ticket_booking.domain.enums.EventCategory;
import com.lhh.ticket_booking.infrastructure.persistence.entity.EventJpaEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface SpringDataEventRepository extends JpaRepository<EventJpaEntity, Long> {

    @Query("""
            SELECT new com.lhh.ticket_booking.application.dto.result.EventSummaryResult(
                    e.id, e.title, e.posterUrl, e.category, e.status, c.name, e.startDate
                    )
            FROM EventJpaEntity e
            LEFT JOIN e.city c
            WHERE (e.status IN (com.lhh.ticket_booking.domain.enums.EventStatus.UPCOMING, com.lhh.ticket_booking.domain.enums.EventStatus.ACTIVE))
              AND (:keyword IS NULL OR :keyword = '' OR LOWER(e.title) LIKE LOWER(CONCAT('%', :keyword, '%')))
              AND (:cityCode IS NULL OR :cityCode = '' OR c.code = :cityCode)
              AND (:category IS NULL OR e.category = :category)
            ORDER BY e.startDate ASC, e.id DESC
        """
    )
    Page<EventSummaryResult> searchEvents(
            @Param("keyword") String keyword,
            @Param("cityCode") String cityCode,
            @Param("category") EventCategory category,
            Pageable pageable
    );

    @Query("""
        SELECT new com.lhh.ticket_booking.application.dto.result.EventDetailResult(
            e.id, e.title, e.description, e.durationMinutes, e.posterUrl, e.category, c.name, st.locationName,
            e.status
        ) FROM EventJpaEntity e
        JOIN e.city c
        JOIN e.showtimes st
        WHERE e.id = :id
    """)
    EventDetailResult findByEventId(@Param("id") Long id);
}
