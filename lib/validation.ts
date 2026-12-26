export interface LeadFormData {
  fullName: string;
  phone: string;
  email?: string;
  propertyType: string;
  service: string;
  location: string;
  description: string;
  sourceSlug?: string;
}

export interface ValidationErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  propertyType?: string;
  service?: string;
  location?: string;
  description?: string;
}

export function validateIndianPhone(phone: string): boolean {
  // Strip non-digits
  const cleaned = phone.replace(/\D/g, "");
  // Allow 10 digits starting with 6-9, or 12 digits starting with 91 followed by 6-9
  if (cleaned.length === 10 && /^[6-9]\d{9}$/.test(cleaned)) {
    return true;
  }
  if (cleaned.length === 12 && /^91[6-9]\d{9}$/.test(cleaned)) {
    return true;
  }
  return false;
}

export function validateLeadForm(data: LeadFormData): {
  isValid: boolean;
  errors: ValidationErrors;
} {
  const errors: ValidationErrors = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name (minimum 2 characters).";
  }

  if (!data.phone || !validateIndianPhone(data.phone)) {
    errors.phone = "Please enter a valid 10-digit Indian mobile number.";
  }

  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.propertyType) {
    errors.propertyType = "Please select your property type.";
  }

  if (!data.service) {
    errors.service = "Please select the service required.";
  }

  if (!data.location) {
    errors.location = "Please select your project location.";
  }

  if (!data.description || data.description.trim().length < 10) {
    errors.description = "Please describe the problem in at least 10 characters.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
