package com.example.crudapi.controller;

import com.example.crudapi.security.JwtUtil;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/auth")
@Validated
public class AuthController {

	private final AuthenticationManager authenticationManager;
	private final JwtUtil jwtUtil;

	public AuthController(AuthenticationManager authenticationManager, JwtUtil jwtUtil) {
		this.authenticationManager = authenticationManager;
		this.jwtUtil = jwtUtil;
	}

	@PostMapping("/login")
	public ResponseEntity<?> login(@RequestBody LoginRequest request) {
		try {
			Authentication auth = authenticationManager.authenticate(
					new UsernamePasswordAuthenticationToken(request.username(), request.password())
			);

			UserDetails principal = (UserDetails) auth.getPrincipal();
			Map<String, Object> extra = new HashMap<>();
			extra.put("roles", principal.getAuthorities().stream().map(GrantedAuthority::getAuthority).collect(Collectors.toList()));
			String token = jwtUtil.generateToken(principal.getUsername(), extra);

			Map<String, Object> body = new HashMap<>();
			body.put("token", token);
			body.put("username", principal.getUsername());
			body.put("roles", extra.get("roles"));
			return ResponseEntity.ok(body);
		} catch (BadCredentialsException ex) {
			return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));
		}
	}

	record LoginRequest(@NotBlank String username, @NotBlank String password) {}
}
