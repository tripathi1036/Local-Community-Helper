package com.localhelper.model;

import jakarta.persistence.*;

@Entity
@Table(name = "helper_services")
public class HelperService {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) public Long id;
    public String title;
    @Column(length = 1000) public String description;
    public String category;
    public String location;
    public double price;
    public double rating;
    public int reviewCount;
    @ManyToOne(fetch = FetchType.EAGER, optional = false) public User vendor;
}
