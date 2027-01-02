package com.roofshield.enquiry;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

public final class EnquiryDtos {
    private EnquiryDtos() {
    }

    /** Public lead form submission from the website. */
    public record CreateLeadRequest(
            @NotBlank String fullName,
            @NotBlank String phone,
            String email,
            @NotBlank String propertyType,
            @NotBlank String service,
            @NotBlank String location,
            @Positive Integer areaSqFt,
            @NotBlank String description,
            String source,
            String landingPage) {
    }

    public record UpdateEnquiryRequest(
            String status,
            String priority,
            UUID assignedTo,
            BigDecimal quotationAmount,
            String outcome) {
    }

    public record EnquiryResponse(
            UUID id, String reference, String fullName, String phone, String email,
            String propertyType, String service, String location, Integer areaSqFt,
            String description, String source, String landingPage, UUID assignedTo,
            String status, String priority, BigDecimal quotationAmount, String outcome,
            Instant createdAt, Instant updatedAt) {

        public static EnquiryResponse from(Enquiry e) {
            return new EnquiryResponse(
                    e.getId(), e.getReference(), e.getFullName(), e.getPhone(), e.getEmail(),
                    e.getPropertyType(), e.getService(), e.getLocation(), e.getAreaSqFt(),
                    e.getDescription(), e.getSource(), e.getLandingPage(), e.getAssignedTo(),
                    e.getStatus(), e.getPriority(), e.getQuotationAmount(), e.getOutcome(),
                    e.getCreatedAt(), e.getUpdatedAt());
        }
    }

    public record EnquiryPage(
            List<EnquiryResponse> enquiries, long total, int page, int pages) {
    }
}
