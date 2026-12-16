package com.localhelper.controller;

import com.localhelper.dto.Dtos.*;
import com.localhelper.model.*;
import com.localhelper.repo.*;
import com.localhelper.security.JwtUtil;
import jakarta.validation.Valid;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserRepository users;
    private final ServiceRepository services;
    private final PasswordEncoder encoder;
    private final JwtUtil jwt;

    public AuthController(UserRepository users, ServiceRepository services, PasswordEncoder encoder, JwtUtil jwt) {
        this.users = users; this.services = services; this.encoder = encoder; this.jwt = jwt;
    }

    @PostMapping("/register")
    @Transactional
    public ResponseEntity<Map<String, String>> register(@Valid @RequestBody RegisterReq r) {
        String email = r.email().trim().toLowerCase();
        if (users.existsByEmail(email)) throw new ResponseStatusException(HttpStatus.CONFLICT, "Email is already registered");
        User u = new User();
        u.name = r.name().trim(); u.email = email; u.password = encoder.encode(r.password()); u.role = r.role();
        users.save(u);
        if (r.role() == Role.VENDOR) {          // every vendor gets a listing automatically
            HelperService s = new HelperService();
            s.vendor = u;
            s.category = r.category() != null ? r.category().toUpperCase() : "PLUMBER";
            s.title = u.name + " - " + s.category.substring(0, 1) + s.category.substring(1).toLowerCase() + " services";
            s.description = r.description() != null ? r.description() : "Reliable local " + s.category.toLowerCase() + " services.";
            s.location = r.location() != null ? r.location() : "Indore";
            s.price = r.price() != null ? r.price() : 500;
            services.save(s);
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("message", "Registered successfully"));
    }

    @PostMapping("/login")
    public AuthRes login(@Valid @RequestBody LoginReq r) {
        User u = users.findByEmail(r.email().trim().toLowerCase())
                .filter(x -> encoder.matches(r.password(), x.password))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));
        return new AuthRes(u.id, u.name, u.email, u.role, jwt.generate(u));
    }
}
