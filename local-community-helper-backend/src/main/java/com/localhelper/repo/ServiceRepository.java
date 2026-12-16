package com.localhelper.repo;

import com.localhelper.model.HelperService;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ServiceRepository extends JpaRepository<HelperService, Long> {
    /** Pass "" for any filter you don't want to apply. */
    @Query("""
        select s from HelperService s
        where (:category = '' or s.category = :category)
          and (:location = '' or lower(s.location) like lower(concat('%', :location, '%')))
          and (:q = '' or lower(s.title) like lower(concat('%', :q, '%'))
                       or lower(s.description) like lower(concat('%', :q, '%'))
                       or lower(s.vendor.name) like lower(concat('%', :q, '%')))
        order by s.rating desc, s.id desc
        """)
    List<HelperService> search(@Param("category") String category, @Param("location") String location, @Param("q") String q);

    List<HelperService> findTop6ByOrderByRatingDesc();
    List<HelperService> findByVendorId(Long vendorId);
}
