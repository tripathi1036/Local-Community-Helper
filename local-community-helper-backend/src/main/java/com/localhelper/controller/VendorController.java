package com.localhelper.controller;

import com.localhelper.dto.Dtos;
import com.localhelper.dto.Dtos.*;
import com.localhelper.model.*;
import com.localhelper.repo.*;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/vendors/me")
public class VendorController {
    private final UserRepository users;
    private final ServiceRepository services;

    public VendorController(UserRepository users, ServiceRepository services) { this.users = users; this.services = services; }

    private User me(Authentication a) {
        return users.findByEmail(a.getName()).orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Please log in again"));
    }

    @GetMapping("/availability")
    public Map<String, Boolean> availability(Authentication a) { return Map.of("available", me(a).available); }

    @PatchMapping("/availability")
    public Map<String, Boolean> setAvailability(@RequestBody AvailabilityReq req, Authentication a) {
        User u = me(a);
        u.available = req.available();
        users.save(u);
        return Map.of("available", u.available);
    }

    /** Edit your own listing (frontend form for this is optional). */
    @PutMapping("/service")
    public ServiceRes updateService(@RequestBody ServiceUpsertReq r, Authentication a) {
        User u = me(a);
        HelperService s = services.findByVendorId(u.id).stream().findFirst()
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "No listing found"));
        if (r.title() != null) s.title = r.title();
        if (r.description() != null) s.description = r.description();
        if (r.category() != null) s.category = r.category().toUpperCase();
        if (r.location() != null) s.location = r.location();
        if (r.price() != null) s.price = r.price();
        return Dtos.of(services.save(s));
    }
}
