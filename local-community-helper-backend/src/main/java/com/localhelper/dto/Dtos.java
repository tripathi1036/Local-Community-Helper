package com.localhelper.dto;

import com.localhelper.model.*;
import jakarta.validation.constraints.*;
import java.time.LocalDateTime;

public final class Dtos {
    private Dtos() {}

    public record LoginReq(@NotBlank @Email String email, @NotBlank String password) {}
    public record RegisterReq(@NotBlank String name, @NotBlank @Email String email,
                              @NotBlank @Size(min = 6) String password, @NotNull Role role,
                              String category, String location, Double price, String description) {}
    public record AuthRes(Long id, String name, String email, Role role, String token) {}

    public record ServiceRes(Long id, String title, String description, String category, String location,
                             double price, double rating, int reviewCount, String vendorName, boolean available) {}
    public record ServiceUpsertReq(String title, String description, String category, String location, Double price) {}
    public record AvailabilityReq(boolean available) {}

    public record BookingReq(@NotNull Long serviceId, @NotNull LocalDateTime date, @NotBlank String address, String notes) {}
    public record StatusReq(@NotNull BookingStatus status) {}
    public record ReviewReq(@Min(1) @Max(5) int rating, String comment) {}
    public record BookingRes(Long id, Long serviceId, String serviceTitle, String userName, String vendorName,
                             LocalDateTime date, String address, String notes, BookingStatus status, boolean reviewed) {}

    public static ServiceRes of(HelperService s) {
        return new ServiceRes(s.id, s.title, s.description, s.category, s.location, s.price,
                Math.round(s.rating * 10.0) / 10.0, s.reviewCount, s.vendor.name, s.vendor.available);
    }
    public static BookingRes of(Booking b) {
        return new BookingRes(b.id, b.service.id, b.service.title, b.user.name, b.service.vendor.name,
                b.bookingDate, b.address, b.notes, b.status, b.reviewed);
    }
}
