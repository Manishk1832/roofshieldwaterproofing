package com.roofshield.common;

public final class PhoneNumbers {
    private PhoneNumbers() {
    }

    /** Last 10 digits, so +91 / spaces / dashes never break matching. */
    public static String lastTenDigits(String value) {
        if (value == null) return "";
        String digits = value.replaceAll("\\D", "");
        return digits.length() <= 10 ? digits : digits.substring(digits.length() - 10);
    }
}
