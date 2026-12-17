
package com.neuroscan.backend.service;

import com.neuroscan.backend.entity.AppUser;
import com.neuroscan.backend.entity.Profile;
import com.neuroscan.backend.repository.ProfileRepository;
import com.neuroscan.backend.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProfileService {

    private final ProfileRepository profileRepository;
    private final UserRepository userRepository;

    public ProfileService(
            ProfileRepository profileRepository,
            UserRepository userRepository) {
        this.profileRepository = profileRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public Profile getProfile(String email) {

        AppUser user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        return profileRepository.findByUser_Email(email)
                .orElseGet(() -> {
                    Profile profile = new Profile();
                    profile.setUser(user);
                    profile.setName(user.getName());
                    profile.setEmail(user.getEmail());
                    profile.setRole("Research Workspace User");
                    return profileRepository.save(profile);
                });
    }

    @Transactional
    public Profile saveProfile(Profile request, String email) {

        AppUser user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        Profile existing = profileRepository
                .findByUser_Email(email)
                .orElseGet(() -> {
                    Profile profile = new Profile();
                    profile.setUser(user);
                    profile.setEmail(user.getEmail());
                    return profile;
                });

        existing.setName(request.getName());
        existing.setPhone(request.getPhone());
        existing.setLocation(request.getLocation());
        existing.setEducation(request.getEducation());
        existing.setRole(request.getRole());
        existing.setBio(request.getBio());

        // Email is taken from the authenticated account.
        existing.setEmail(user.getEmail());

        return profileRepository.save(existing);
    }
}
