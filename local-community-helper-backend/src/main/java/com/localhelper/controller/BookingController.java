package com.localhelper.controller;

import com.localhelper.dto.Dtos;
import com.localhelper.dto.Dtos.*;
import com.localhelper.model.*;
import com.localhelper.repo.*;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {
    private final BookingRepository bookings;
    private final ServiceRepository services;
    private final UserRepository users;
    private final ReviewRepository reviews;

    public BookingController(BookingRepository b, ServiceRepository s, UserRepository u, ReviewRepository r) {
        this.bookings = b; this.services = s; this.users = u; this.reviews = r;
    }

    private User me(Authentication a) {
        return users.findByEmail(a.getName()).orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Please log in again"));
    }
    private static ResponseStatusException err(HttpStatus s, String m) { return new ResponseStatusException(s, m); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public BookingRes create(@Valid @RequestBody BookingReq r, Authentication a) {
        HelperService s = services.findById(r.serviceId()).orElseThrow(() -> err(HttpStatus.NOT_FOUND, "Service not found"));
        if (!s.vendor.available) throw err(HttpStatus.BAD_REQUEST, "This helper is not available right now");
        Booking b = new Booking();
        b.service = s; b.user = me(a); b.bookingDate = r.date(); b.address = r.address(); b.notes = r.notes();
        return Dtos.of(bookings.save(b));
    }

    @GetMapping("/my")
    public List<BookingRes> mine(Authentication a) {
        return bookings.findByUserIdOrderByIdDesc(me(a).id).stream().map(Dtos::of).toList();
    }

    @GetMapping("/vendor")
    public List<BookingRes> forVendor(Authentication a) {
        return bookings.findByServiceVendorIdOrderByIdDesc(me(a).id).stream().map(Dtos::of).toList();
    }

    @PatchMapping("/{id}/status")
    public BookingRes updateStatus(@PathVariable Long id, @Valid @RequestBody StatusReq req, Authentication a) {
        Booking b = bookings.findById(id).orElseThrow(() -> err(HttpStatus.NOT_FOUND, "Booking not found"));
        User u = me(a);
        BookingStatus to = req.status();
        if (u.role == Role.USER) {
            if (!b.user.id.equals(u.id)) throw err(HttpStatus.FORBIDDEN, "Not your booking");
            boolean open = b.status == BookingStatus.PENDING || b.status == BookingStatus.ACCEPTED;
            if (to != BookingStatus.CANCELLED || !open) throw err(HttpStatus.BAD_REQUEST, "You can only cancel pending or accepted bookings");
        } else {
            if (!b.service.vendor.id.equals(u.id)) throw err(HttpStatus.FORBIDDEN, "Not your request");
            boolean ok = (b.status == BookingStatus.PENDING && (to == BookingStatus.ACCEPTED || to == BookingStatus.REJECTED))
                      || (b.status == BookingStatus.ACCEPTED && to == BookingStatus.COMPLETED);
            if (!ok) throw err(HttpStatus.BAD_REQUEST, "Invalid status change from " + b.status + " to " + to);
        }
        b.status = to;
        return Dtos.of(bookings.save(b));
    }

    @PostMapping("/{id}/review")
    @Transactional
    @ResponseStatus(HttpStatus.CREATED)
    public void review(@PathVariable Long id, @Valid @RequestBody ReviewReq req, Authentication a) {
        Booking b = bookings.findById(id).orElseThrow(() -> err(HttpStatus.NOT_FOUND, "Booking not found"));
        if (!b.user.id.equals(me(a).id)) throw err(HttpStatus.FORBIDDEN, "Not your booking");
        if (b.status != BookingStatus.COMPLETED) throw err(HttpStatus.BAD_REQUEST, "You can review only completed bookings");
        if (b.reviewed) throw err(HttpStatus.CONFLICT, "Already reviewed");
        Review rv = new Review();
        rv.booking = b; rv.rating = req.rating(); rv.comment = req.comment();
        reviews.save(rv);
        HelperService s = b.service;
        s.rating = (s.rating * s.reviewCount + req.rating()) / (s.reviewCount + 1);
        s.reviewCount++;
        services.save(s);
        b.reviewed = true;
        bookings.save(b);
    }
}
