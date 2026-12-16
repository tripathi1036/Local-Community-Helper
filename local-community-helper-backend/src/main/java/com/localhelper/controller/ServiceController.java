package com.localhelper.controller;

import com.localhelper.dto.Dtos;
import com.localhelper.dto.Dtos.ServiceRes;
import com.localhelper.repo.ServiceRepository;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/services")
public class ServiceController {
    private final ServiceRepository services;
    public ServiceController(ServiceRepository services) { this.services = services; }

    @GetMapping
    public List<ServiceRes> list(@RequestParam(defaultValue = "") String category,
                                 @RequestParam(defaultValue = "") String location,
                                 @RequestParam(defaultValue = "") String q) {
        return services.search(category.trim().toUpperCase(), location.trim(), q.trim()).stream().map(Dtos::of).toList();
    }

    @GetMapping("/top-rated")
    public List<ServiceRes> topRated() {
        return services.findTop6ByOrderByRatingDesc().stream().map(Dtos::of).toList();
    }

    @GetMapping("/{id}")
    public ServiceRes get(@PathVariable Long id) {
        return services.findById(id).map(Dtos::of)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Service not found"));
    }
}
