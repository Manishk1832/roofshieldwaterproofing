package com.roofshield.enquiry;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.UUID;

public interface EnquiryRepository extends JpaRepository<Enquiry, UUID> {

    boolean existsByReference(String reference);

    @Query("""
            SELECT e FROM Enquiry e
            WHERE e.deletedAt IS NULL
              AND (:status = '' OR e.status = :status)
              AND (:q = ''
                   OR LOWER(e.fullName) LIKE LOWER(CONCAT('%', :q, '%'))
                   OR e.phone LIKE CONCAT('%', :q, '%')
                   OR LOWER(e.reference) LIKE LOWER(CONCAT('%', :q, '%'))
                   OR LOWER(e.location) LIKE LOWER(CONCAT('%', :q, '%'))
                   OR LOWER(e.service) LIKE LOWER(CONCAT('%', :q, '%')))
            """)
    Page<Enquiry> search(@Param("q") String q, @Param("status") String status, Pageable pageable);
}
