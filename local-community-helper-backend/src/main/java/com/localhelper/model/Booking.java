package com.localhelper.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
public class Booking {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) public Long id;
    @ManyToOne(fetch = FetchType.EAGER, optional = false) public HelperService service;
    @ManyToOne(fetch = FetchType.EAGER, optional = false) public User user;
    @Column(name = "booking_date") public LocalDateTime bookingDate;
    public String address;
    @Column(length = 1000) public String notes;
    @Enumerated(EnumType.STRING) public BookingStatus status = BookingStatus.PENDING;
    public boolean reviewed;
}
