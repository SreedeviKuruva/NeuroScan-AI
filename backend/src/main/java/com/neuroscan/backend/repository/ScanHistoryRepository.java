
package com.neuroscan.backend.repository;

import com.neuroscan.backend.entity.ScanHistory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ScanHistoryRepository
        extends JpaRepository<ScanHistory, Long> {

    List<ScanHistory> findAllByUser_EmailOrderByCreatedAtDesc(
            String email
    );

    Optional<ScanHistory> findByIdAndUser_Email(
            Long id,
            String email
    );
}
