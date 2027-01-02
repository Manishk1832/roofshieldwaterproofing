package com.roofshield.warranty;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface WarrantyRepository extends JpaRepository<WarrantyCertificate, UUID> {

    Optional<WarrantyCertificate> findByCertificateNoIgnoreCase(String certificateNo);

    boolean existsByCertificateNo(String certificateNo);

    @Query("""
            SELECT c FROM WarrantyCertificate c
            WHERE :q = ''
               OR LOWER(c.certificateNo) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(c.customerName) LIKE LOWER(CONCAT('%', :q, '%'))
               OR c.phone LIKE CONCAT('%', :q, '%')
               OR LOWER(c.city) LIKE LOWER(CONCAT('%', :q, '%'))
            ORDER BY c.createdAt DESC
            """)
    List<WarrantyCertificate> search(@Param("q") String q);
}
