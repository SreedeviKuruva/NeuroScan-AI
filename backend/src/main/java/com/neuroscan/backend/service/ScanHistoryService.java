

package com.neuroscan.backend.service;

import com.neuroscan.backend.entity.AppUser;
import com.neuroscan.backend.entity.ScanHistory;
import com.neuroscan.backend.repository.ScanHistoryRepository;
import com.neuroscan.backend.repository.UserRepository;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ScanHistoryService {

    private final ScanHistoryRepository scanRepository;
    private final UserRepository userRepository;

    public ScanHistoryService(
            ScanHistoryRepository scanRepository,
            UserRepository userRepository) {
        this.scanRepository = scanRepository;
        this.userRepository = userRepository;
    }

    public ScanHistory saveScan(ScanHistory scan, String email) {

        AppUser user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        scan.setUser(user);

        return scanRepository.save(scan);
    }

    public List<ScanHistory> getAllScans(String email) {
        return scanRepository
                .findAllByUser_EmailOrderByCreatedAtDesc(email);
    }

    public Optional<ScanHistory> getScanById(
            Long id,
            String email) {

        return scanRepository.findByIdAndUser_Email(id, email);
    }

    public boolean deleteScan(Long id, String email) {

        Optional<ScanHistory> scan =
                scanRepository.findByIdAndUser_Email(id, email);

        if (scan.isEmpty()) {
            return false;
        }

        scanRepository.delete(scan.get());
        return true;
    }
}
