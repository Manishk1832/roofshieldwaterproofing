package com.roofshield.enquiry;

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

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api")
public class EnquiryController {

    private final EnquiryService service;

    public EnquiryController(EnquiryService service) {
        this.service = service;
    }

    /** Public: website lead / contact form. */
    @PostMapping("/lead")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, EnquiryDtos.EnquiryResponse> createLead(
            @Valid @RequestBody EnquiryDtos.CreateLeadRequest request) {
        return Map.of("enquiry", service.createLead(request));
    }

    @GetMapping("/admin/enquiries")
    public EnquiryDtos.EnquiryPage list(
            @RequestParam(defaultValue = "") String q,
            @RequestParam(defaultValue = "") String status,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "25") int limit) {
        return service.list(q, status, page, limit);
    }

    @GetMapping("/admin/enquiries/{id}")
    public Map<String, EnquiryDtos.EnquiryResponse> get(@PathVariable UUID id) {
        return Map.of("enquiry", service.get(id));
    }

    @PatchMapping("/admin/enquiries/{id}")
    public Map<String, EnquiryDtos.EnquiryResponse> update(
            @PathVariable UUID id, @RequestBody EnquiryDtos.UpdateEnquiryRequest request) {
        return Map.of("enquiry", service.update(id, request));
    }
}
