
package com.neuroscan.backend.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.neuroscan.backend.entity.PasswordResetOtp;

public interface PasswordResetOtpRepository
        extends JpaRepository<PasswordResetOtp, Long> {

    Optional<PasswordResetOtp> findFirstByEmailAndUsedFalseOrderByIdDesc(
        String email
    );

    void deleteByEmail(String email);
}
