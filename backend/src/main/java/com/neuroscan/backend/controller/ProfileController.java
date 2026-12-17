
package com.neuroscan.backend.controller;

import com.neuroscan.backend.entity.Profile;
import com.neuroscan.backend.service.ProfileService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "http://localhost:5173")
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping
    public ResponseEntity<Profile> getProfile(
            Authentication authentication) {

        return ResponseEntity.ok(
                profileService.getProfile(authentication.getName())
        );
    }

    @PutMapping
    public ResponseEntity<Profile> updateProfile(
            @RequestBody Profile profile,
            Authentication authentication) {

        return ResponseEntity.ok(
                profileService.saveProfile(
                        profile,
                        authentication.getName()
                )
        );
    }
}
