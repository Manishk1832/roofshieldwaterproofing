package com.roofshield.config;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpStatus;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

/**
 * Pilot security: admin endpoints require the X-Admin-Key header.
 * This is a stepping stone — when the auth module migrates, replace
 * this filter with Spring Security + JWT using the existing users/roles tables.
 * Public endpoints (warranty verify, lead creation, health) stay open.
 */
@Configuration
public class SecurityConfig {

    @Value("${roofshield.admin-api-key}")
    private String adminApiKey;

    @Value("${roofshield.cors-allowed-origins}")
    private String corsAllowedOrigins;

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of(corsAllowedOrigins.split(",")));
        config.setAllowedMethods(List.of("GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("Content-Type", "X-Admin-Key", "Authorization"));
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/api/**", config);
        return source;
    }

    @Bean
    public OncePerRequestFilter adminKeyFilter() {
        return new OncePerRequestFilter() {
            @Override
            protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
                                            FilterChain chain) throws ServletException, IOException {
                String path = request.getRequestURI();
                boolean adminPath = path.startsWith("/api/admin/");
                boolean preflight = "OPTIONS".equalsIgnoreCase(request.getMethod());
                if (adminPath && !preflight) {
                    String provided = request.getHeader("X-Admin-Key");
                    if (provided == null || !provided.equals(adminApiKey)) {
                        response.setStatus(HttpStatus.UNAUTHORIZED.value());
                        response.setContentType("application/json");
                        response.getWriter().write("{\"message\":\"Admin API key required.\"}");
                        return;
                    }
                }
                chain.doFilter(request, response);
            }
        };
    }
}
