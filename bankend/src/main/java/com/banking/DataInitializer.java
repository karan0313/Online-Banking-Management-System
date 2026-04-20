package com.banking;

import com.banking.model.*;
import com.banking.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {

        // Auto create SUPER_ADMIN if not exists
        if (!userRepository.existsByEmail("admin@banking.com")) {

            User admin = User.builder()
                    .fullName("Super Admin")
                    .email("admin@banking.com")
                    .password(passwordEncoder.encode("admin123"))
                    .phone("9000000000")
                    .role(Role.BANK_ADMIN)
                    .status(UserStatus.ACTIVE)
                    .build();

            userRepository.save(admin);
            log.info("✅ Admin created successfully!");
            log.info("📧 Email    → admin@banking.com");
            log.info("🔑 Password → admin123");

        } else {
            log.info("✅ Admin already exists — skipping creation!");
        }
    }
}