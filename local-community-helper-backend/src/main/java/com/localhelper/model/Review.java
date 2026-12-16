package com.localhelper.model;

import jakarta.persistence.*;

@Entity
@Table(name = "reviews")
public class Review {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) public Long id;
    @ManyToOne(fetch = FetchType.EAGER, optional = false) public Booking booking;
    public int rating;
    @Column(length = 1000) public String comment;
}
