package com.roofshield.warranty;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

public final class WarrantyDtos {
    private WarrantyDtos() {
    }

    public record IssueRequest(
            @NotBlank String customerName,
            @NotBlank String phone,
            String email,
            @NotBlank String propertyAddress,
            @NotBlank String city,
            @NotBlank String service,
            String systemUsed,
            @Positive Integer areaSqFt,
            @NotNull LocalDate startDate,
            @Min(1) @Max(30) int warrantyYears,
            String notes,
            String issuedBy) {
    }

    public record VerifyRequest(@NotBlank String certificateNo, @NotBlank String phone) {
    }

    /** Full admin view. */
    public record CertificateResponse(
            UUID id, String certificateNo, String customerName, String phone, String email,
            String propertyAddress, String city, String service, String systemUsed,
            Integer areaSqFt, LocalDate startDate, int warrantyYears, LocalDate endDate,
            String status, String state, String notes, String issuedBy, Instant createdAt) {

        public static CertificateResponse from(WarrantyCertificate c) {
            return new CertificateResponse(
                    c.getId(), c.getCertificateNo(), c.getCustomerName(), c.getPhone(), c.getEmail(),
                    c.getPropertyAddress(), c.getCity(), c.getService(), c.getSystemUsed(),
                    c.getAreaSqFt(), c.getStartDate(), c.getWarrantyYears(), c.getEndDate(),
                    c.getStatus(), c.state(), c.getNotes(), c.getIssuedBy(), c.getCreatedAt());
        }
    }

    /** Public view: never exposes email, phone or internal notes. */
    public record PublicCertificate(
            String certificateNo, String customerName, String propertyAddress, String city,
            String service, String systemUsed, Integer areaSqFt,
            LocalDate startDate, int warrantyYears, LocalDate endDate) {

        public static PublicCertificate from(WarrantyCertificate c) {
            return new PublicCertificate(
                    c.getCertificateNo(), c.getCustomerName(), c.getPropertyAddress(), c.getCity(),
                    c.getService(), c.getSystemUsed(), c.getAreaSqFt(),
                    c.getStartDate(), c.getWarrantyYears(), c.getEndDate());
        }
    }

    public record VerifyResponse(boolean verified, String state, PublicCertificate certificate) {
    }
}
