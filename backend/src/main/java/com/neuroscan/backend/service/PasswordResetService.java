
package com.neuroscan.backend.service;

import java.time.LocalDateTime;
import java.security.SecureRandom;
import java.util.Optional;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.neuroscan.backend.entity.AppUser;
import com.neuroscan.backend.entity.PasswordResetOtp;
import com.neuroscan.backend.repository.PasswordResetOtpRepository;
import com.neuroscan.backend.repository.UserRepository;

@Service
public class PasswordResetService {

    private final UserRepository userRepository;
    private final PasswordResetOtpRepository otpRepository;
    private final EmailService emailService;
    private final PasswordEncoder passwordEncoder;

    public PasswordResetService(
            UserRepository userRepository,
            PasswordResetOtpRepository otpRepository,
            EmailService emailService,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.otpRepository = otpRepository;
        this.emailService = emailService;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public String sendResetOtp(String email) {

        String normalizedEmail = email.trim().toLowerCase();

        Optional<AppUser> user =
                userRepository.findByEmail(normalizedEmail);

        if (user.isEmpty()) {
            return "If the account exists, an OTP will be sent.";
        }

        SecureRandom random = new SecureRandom();
        String otp = String.format("%06d", random.nextInt(1000000));

        otpRepository.deleteByEmail(normalizedEmail);

        PasswordResetOtp resetOtp = new PasswordResetOtp();
        resetOtp.setEmail(normalizedEmail);
        resetOtp.setOtpHash(passwordEncoder.encode(otp));
        resetOtp.setExpiryTime(LocalDateTime.now().plusMinutes(5));
        resetOtp.setUsed(false);

        otpRepository.save(resetOtp);

        emailService.sendOtpEmail(normalizedEmail, otp);

        return "If the account exists, an OTP will be sent.";
    }

    @Transactional
    public String resetPassword(
            String email,
            String otp,
            String newPassword) {

        String normalizedEmail = email.trim().toLowerCase();

        PasswordResetOtp resetOtp = otpRepository
                .findFirstByEmailAndUsedFalseOrderByIdDesc(normalizedEmail)
                .orElseThrow(() ->
                        new IllegalArgumentException("Invalid or expired OTP."));

        if (resetOtp.getExpiryTime().isBefore(LocalDateTime.now())) {
            otpRepository.deleteByEmail(normalizedEmail);
            throw new IllegalArgumentException("OTP has expired. Request a new OTP.");
        }

        if (!passwordEncoder.matches(otp, resetOtp.getOtpHash())) {
            throw new IllegalArgumentException("Incorrect OTP.");
        }

        AppUser user = userRepository.findByEmail(normalizedEmail)
                .orElseThrow(() ->
                        new IllegalArgumentException("User account not found."));

        user.setPasswordHash(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        otpRepository.deleteByEmail(normalizedEmail);

        return "Password reset successfully.";
    }
}
