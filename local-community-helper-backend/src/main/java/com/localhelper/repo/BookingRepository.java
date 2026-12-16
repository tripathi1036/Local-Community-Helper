package com.localhelper.repo;

import com.localhelper.model.Booking;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUserIdOrderByIdDesc(Long userId);
    List<Booking> findByServiceVendorIdOrderByIdDesc(Long vendorId);
}
