

package com.neuroscan.backend.controller;

import com.neuroscan.backend.entity.ScanHistory;
import com.neuroscan.backend.service.ScanHistoryService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/scans")
@CrossOrigin(origins = "http://localhost:5173")
public class ScanHistoryController {

    private final ScanHistoryService service;

    public ScanHistoryController(ScanHistoryService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<ScanHistory> saveScan(
            @RequestBody ScanHistory scan,
            Authentication authentication) {

        ScanHistory saved = service.saveScan(
                scan,
                authentication.getName()
        );

        return ResponseEntity.ok(saved);
    }

    @GetMapping
    public ResponseEntity<List<ScanHistory>> getAllScans(
            Authentication authentication) {

        return ResponseEntity.ok(
                service.getAllScans(authentication.getName())
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<ScanHistory> getScanById(
            @PathVariable Long id,
            Authentication authentication) {

        return service.getScanById(
                id,
                authentication.getName()
        )
        .map(ResponseEntity::ok)
        .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteScan(
            @PathVariable Long id,
            Authentication authentication) {

        boolean deleted = service.deleteScan(
                id,
                authentication.getName()
        );

        if (!deleted) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok("Scan deleted successfully");
    }
}