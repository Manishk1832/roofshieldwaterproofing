package com.roofshield.warranty;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api")
public class WarrantyController {

    private final WarrantyService service;

    public WarrantyController(WarrantyService service) {
        this.service = service;
    }

    @GetMapping("/admin/warranty")
    public Map<String, List<WarrantyDtos.CertificateResponse>> list(
            @RequestParam(defaultValue = "") String q) {
        return Map.of("certificates", service.list(q));
    }

    @PostMapping("/admin/warranty")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, WarrantyDtos.CertificateResponse> issue(
            @Valid @RequestBody WarrantyDtos.IssueRequest request) {
        return Map.of("certificate", service.issue(request));
    }

    @PatchMapping("/admin/warranty/{id}/revoke")
    public Map<String, WarrantyDtos.CertificateResponse> revoke(@PathVariable UUID id) {
        return Map.of("certificate", service.revoke(id));
    }

    @PostMapping("/warranty/verify")
    public WarrantyDtos.VerifyResponse verify(@Valid @RequestBody WarrantyDtos.VerifyRequest request) {
        return service.verify(request);
    }
}
