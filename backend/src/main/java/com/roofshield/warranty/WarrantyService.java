package com.roofshield.warranty;

import com.roofshield.common.ApiException;
import com.roofshield.common.PhoneNumbers;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Service
public class WarrantyService {

    private static final Set<String> SERVICES = Set.of(
            "Roof & Terrace Waterproofing",
            "Wall Seepage Treatment",
            "PU Injection Grouting",
            "Basement Waterproofing",
            "Industrial Waterproofing",
            "Bathroom & Wet-Area Waterproofing");

    private final WarrantyRepository repository;
    private final SecureRandom random = new SecureRandom();

    public WarrantyService(WarrantyRepository repository) {
        this.repository = repository;
    }

    public List<WarrantyDtos.CertificateResponse> list(String q) {
        return repository.search(q == null ? "" : q.trim()).stream()
                .map(WarrantyDtos.CertificateResponse::from)
                .toList();
    }

    @Transactional
    public WarrantyDtos.CertificateResponse issue(WarrantyDtos.IssueRequest request) {
        if (!SERVICES.contains(request.service())) {
            throw ApiException.badRequest("Choose a valid service.");
        }
        if (PhoneNumbers.lastTenDigits(request.phone()).length() != 10) {
            throw ApiException.badRequest("Enter a valid 10-digit phone number.");
        }
        WarrantyCertificate cert = new WarrantyCertificate();
        cert.setCertificateNo(nextCertificateNo());
        cert.setCustomerName(request.customerName().trim());
        cert.setPhone(request.phone().trim());
        cert.setEmail(blankToNull(request.email()));
        cert.setPropertyAddress(request.propertyAddress().trim());
        cert.setCity(request.city().trim());
        cert.setService(request.service());
        cert.setSystemUsed(blankToNull(request.systemUsed()));
        cert.setAreaSqFt(request.areaSqFt());
        cert.setStartDate(request.startDate());
        cert.setWarrantyYears(request.warrantyYears());
        cert.setEndDate(request.startDate().plusYears(request.warrantyYears()).minusDays(1));
        cert.setNotes(blankToNull(request.notes()));
        cert.setIssuedBy(blankToNull(request.issuedBy()));
        return WarrantyDtos.CertificateResponse.from(repository.save(cert));
    }

    @Transactional
    public WarrantyDtos.CertificateResponse revoke(UUID id) {
        WarrantyCertificate cert = repository.findById(id)
                .orElseThrow(() -> ApiException.notFound("Certificate not found."));
        cert.setStatus("revoked");
        cert.setRevokedAt(Instant.now());
        return WarrantyDtos.CertificateResponse.from(repository.save(cert));
    }

    /** Public verification: certificate number AND customer phone must both match. */
    public WarrantyDtos.VerifyResponse verify(WarrantyDtos.VerifyRequest request) {
        String phone = PhoneNumbers.lastTenDigits(request.phone());
        if (phone.length() != 10) {
            throw ApiException.badRequest("Enter your certificate number and the 10-digit phone number on the certificate.");
        }
        WarrantyCertificate cert = repository
                .findByCertificateNoIgnoreCase(request.certificateNo().trim())
                .filter(c -> PhoneNumbers.lastTenDigits(c.getPhone()).equals(phone))
                .orElseThrow(() -> ApiException.notFound(
                        "No warranty certificate matches that number and phone. Check both and try again."));
        return new WarrantyDtos.VerifyResponse(true, cert.state(), WarrantyDtos.PublicCertificate.from(cert));
    }

    private String nextCertificateNo() {
        for (int attempt = 0; attempt < 20; attempt++) {
            String candidate = "RS-W-%d-%06d".formatted(LocalDate.now().getYear(), random.nextInt(1_000_000));
            if (!repository.existsByCertificateNo(candidate)) return candidate;
        }
        throw new IllegalStateException("Could not generate a certificate number.");
    }

    private static String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
