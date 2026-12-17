package com.neuroscan.backend.dto;

public record AuthResponse(
    String token,
    String tokenType,
    String name,
    String email,
    String message
) {}