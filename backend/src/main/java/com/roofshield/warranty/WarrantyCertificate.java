package com.roofshield.warranty;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

/** Maps the existing warranty_certificates table (migration 006). */
@Entity
@Table(name = "warranty_certificates")
public class WarrantyCertificate {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "certificate_no", nullable = false, unique = true)
    private String certificateNo;

    @Column(name = "customer_name", nullable = false)
    private String customerName;

    @Column(nullable = false)
    private String phone;

    private String email;

    @Column(name = "property_address", nullable = false)
    private String propertyAddress;

    @Column(nullable = false)
    private String city;

    @Column(nullable = false)
    private String service;

    @Column(name = "system_used")
    private String systemUsed;

    @Column(name = "area_sq_ft")
    private Integer areaSqFt;

    @Column(name = "start_date", nullable = false)
    private LocalDate startDate;

    @Column(name = "warranty_years", nullable = false)
    private int warrantyYears;

    @Column(name = "end_date", nullable = false)
    private LocalDate endDate;

    @Column(nullable = false)
    private String status = "active";

    private String notes;

    @Column(name = "issued_by")
    private String issuedBy;

    @Column(name = "revoked_at")
    private Instant revokedAt;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        if (createdAt == null) createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
    }

    public String state() {
        if ("revoked".equals(status)) return "revoked";
        return endDate.isBefore(LocalDate.now()) ? "expired" : "valid";
    }

    public UUID getId() { return id; }
    public String getCertificateNo() { return certificateNo; }
    public void setCertificateNo(String certificateNo) { this.certificateNo = certificateNo; }
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPropertyAddress() { return propertyAddress; }
    public void setPropertyAddress(String propertyAddress) { this.propertyAddress = propertyAddress; }
    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    public String getService() { return service; }
    public void setService(String service) { this.service = service; }
    public String getSystemUsed() { return systemUsed; }
    public void setSystemUsed(String systemUsed) { this.systemUsed = systemUsed; }
    public Integer getAreaSqFt() { return areaSqFt; }
    public void setAreaSqFt(Integer areaSqFt) { this.areaSqFt = areaSqFt; }
    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }
    public int getWarrantyYears() { return warrantyYears; }
    public void setWarrantyYears(int warrantyYears) { this.warrantyYears = warrantyYears; }
    public LocalDate getEndDate() { return endDate; }
    public void setEndDate(LocalDate endDate) { this.endDate = endDate; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public String getIssuedBy() { return issuedBy; }
    public void setIssuedBy(String issuedBy) { this.issuedBy = issuedBy; }
    public void setRevokedAt(Instant revokedAt) { this.revokedAt = revokedAt; }
    public Instant getCreatedAt() { return createdAt; }
}
