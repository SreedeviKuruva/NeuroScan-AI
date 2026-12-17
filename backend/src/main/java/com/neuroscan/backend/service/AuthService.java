package com.neuroscan.backend.service;

import com.neuroscan.backend.dto.AuthResponse;
import com.neuroscan.backend.dto.LoginRequest;
import com.neuroscan.backend.dto.RegisterRequest;
import com.neuroscan.backend.entity.AppUser;
import com.neuroscan.backend.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public AuthResponse register(RegisterRequest request) {

        String email = request.email().trim().toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Email is already registered"
            );
        }

        AppUser user = new AppUser();

        user.setName(request.name().trim());
        user.setEmail(email);

        // Store the BCrypt hash, never the plain password.
        user.setPasswordHash(
            passwordEncoder.encode(request.password())
        );

        AppUser savedUser = userRepository.save(user);

        String token = jwtService.generateToken(savedUser.getEmail());

        return new AuthResponse(
            token,
            "Bearer",
            savedUser.getName(),
            savedUser.getEmail(),
            "Registration successful"
        );
    }

    public AuthResponse login(LoginRequest request) {

        String email = request.email().trim().toLowerCase();

        AppUser user = userRepository.findByEmail(email)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Invalid email or password"
            ));

        if (!passwordEncoder.matches(
                request.password(),
                user.getPasswordHash())) {

            throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Invalid email or password"
            );
        }

        String token = jwtService.generateToken(user.getEmail());

        return new AuthResponse(
            token,
            "Bearer",
            user.getName(),
            user.getEmail(),
            "Login successful"
        );
    }
}