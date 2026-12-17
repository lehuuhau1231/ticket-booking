package com.lhh.ticket_booking.domain.enums;

public enum EventCategory {
    MUSIC("Âm nhạc"),
    MOVIE("Phim ảnh"),
    STAGE("Sân khấu"),
    SPORTS("Thể thao"),
    WORKSHOP("Workshop");

    private final String label;

    EventCategory(String label) {
        this.label = label;
    }

    public String getLabel() {
        return this.label;
    }
}
