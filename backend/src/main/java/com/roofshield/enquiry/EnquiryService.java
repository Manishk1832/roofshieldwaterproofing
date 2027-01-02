package com.roofshield.enquiry;

import com.roofshield.common.ApiException;
import com.roofshield.common.PhoneNumbers;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.LocalDate;
import java.util.Set;
import java.util.UUID;

@Service
public class EnquiryService {

    private static final Set<String> STATUSES = Set.of(
            "new", "contact_pending", "contacted", "inspection_scheduled",
            "quotation_requested", "quotation_sent", "negotiation",
            "approved", "won", "lost", "spam");
    private static final Set<String> PRIORITIES = Set.of("low", "normal", "high", "urgent");

    private final EnquiryRepository repository;
    private final SecureRandom random = new SecureRandom();

    public EnquiryService(EnquiryRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public EnquiryDtos.EnquiryResponse createLead(EnquiryDtos.CreateLeadRequest request) {
        if (PhoneNumbers.lastTenDigits(request.phone()).length() != 10) {
            throw ApiException.badRequest("Enter a valid 10-digit phone number.");
        }
        Enquiry enquiry = new Enquiry();
        enquiry.setReference(nextReference());
        enquiry.setFullName(request.fullName().trim());
        enquiry.setPhone(request.phone().trim());
        enquiry.setEmail(blankToNull(request.email()));
        enquiry.setPropertyType(request.propertyType().trim());
        enquiry.setService(request.service().trim());
        enquiry.setLocation(request.location().trim());
        enquiry.setAreaSqFt(request.areaSqFt());
        enquiry.setDescription(request.description().trim());
        enquiry.setSource(blankToNull(request.source()) == null ? "website" : request.source().trim());
        enquiry.setLandingPage(blankToNull(request.landingPage()));
        return EnquiryDtos.EnquiryResponse.from(repository.save(enquiry));
    }

    public EnquiryDtos.EnquiryPage list(String q, String status, int page, int limit) {
        int safePage = Math.max(1, page);
        int safeLimit = Math.min(100, Math.max(1, limit));
        Page<Enquiry> result = repository.search(
                q == null ? "" : q.trim(),
                status == null ? "" : status.trim(),
                PageRequest.of(safePage - 1, safeLimit, Sort.by(Sort.Direction.DESC, "createdAt")));
        return new EnquiryDtos.EnquiryPage(
                result.getContent().stream().map(EnquiryDtos.EnquiryResponse::from).toList(),
                result.getTotalElements(), safePage, Math.max(1, result.getTotalPages()));
    }

    public EnquiryDtos.EnquiryResponse get(UUID id) {
        return EnquiryDtos.EnquiryResponse.from(findActive(id));
    }

    @Transactional
    public EnquiryDtos.EnquiryResponse update(UUID id, EnquiryDtos.UpdateEnquiryRequest request) {
        Enquiry enquiry = findActive(id);
        if (request.status() != null) {
            if (!STATUSES.contains(request.status())) {
                throw ApiException.badRequest("Invalid status: " + request.status());
            }
            enquiry.setStatus(request.status());
        }
        if (request.priority() != null) {
            if (!PRIORITIES.contains(request.priority())) {
                throw ApiException.badRequest("Invalid priority: " + request.priority());
            }
            enquiry.setPriority(request.priority());
        }
        if (request.assignedTo() != null) enquiry.setAssignedTo(request.assignedTo());
        if (request.quotationAmount() != null) enquiry.setQuotationAmount(request.quotationAmount());
        if (request.outcome() != null) enquiry.setOutcome(request.outcome());
        return EnquiryDtos.EnquiryResponse.from(repository.save(enquiry));
    }

    private Enquiry findActive(UUID id) {
        return repository.findById(id)
                .filter(e -> e.getDeletedAt() == null)
                .orElseThrow(() -> ApiException.notFound("Enquiry not found."));
    }

    private String nextReference() {
        for (int attempt = 0; attempt < 20; attempt++) {
            String candidate = "RS-%d-%06d".formatted(LocalDate.now().getYear(), random.nextInt(1_000_000));
            if (!repository.existsByReference(candidate)) return candidate;
        }
        throw new IllegalStateException("Could not generate an enquiry reference.");
    }

    private static String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
