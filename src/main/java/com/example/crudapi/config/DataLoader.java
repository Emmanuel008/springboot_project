package com.example.crudapi.config;

import com.example.crudapi.entity.Product;
import com.example.crudapi.entity.Role;
import com.example.crudapi.entity.UserAccount;
import com.example.crudapi.repository.ProductRepository;
import com.example.crudapi.repository.RoleRepository;
import com.example.crudapi.repository.UserAccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Optional;

@Component
public class DataLoader implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final RoleRepository roleRepository;
    private final UserAccountRepository userAccountRepository;
    private final PasswordEncoder passwordEncoder;

    @Autowired
    public DataLoader(ProductRepository productRepository,
                      RoleRepository roleRepository,
                      UserAccountRepository userAccountRepository,
                      PasswordEncoder passwordEncoder) {
        this.productRepository = productRepository;
        this.roleRepository = roleRepository;
        this.userAccountRepository = userAccountRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        // Seed roles if not present
        Role adminRole = roleRepository.findByName("ADMIN").orElseGet(() -> roleRepository.save(new Role("ADMIN")));
        Role userRole = roleRepository.findByName("USER").orElseGet(() -> roleRepository.save(new Role("USER")));

        // Ensure admin user exists and has hashed password
        Optional<UserAccount> existingAdmin = userAccountRepository.findByUsername("admin");
        if (existingAdmin.isPresent()) {
            UserAccount admin = existingAdmin.get();
            String pwd = admin.getPasswordHash();
            // If not a BCrypt hash (starts with $2), re-hash default password
            if (pwd == null || !pwd.startsWith("$2")) {
                admin.setPasswordHash(passwordEncoder.encode("admin12345"));
                if (admin.getRoles() == null || admin.getRoles().isEmpty()) {
                    admin.setRoles(new HashSet<>(Arrays.asList(adminRole, userRole)));
                }
                if (!admin.isEnabled()) admin.setEnabled(true);
                userAccountRepository.save(admin);
            }
        } else {
            UserAccount admin = new UserAccount();
            admin.setUsername("admin");
            admin.setEmail("admin@example.com");
            admin.setPasswordHash(passwordEncoder.encode("admin12345"));
            admin.setEnabled(true);
            admin.setRoles(new HashSet<>(Arrays.asList(adminRole, userRole)));
            userAccountRepository.save(admin);
        }

        // Clear and seed products
        productRepository.deleteAll();

        Product product1 = new Product();
        product1.setName("Laptop");
        product1.setDescription("High-performance laptop with latest specifications");
        product1.setPrice(new BigDecimal("999.99"));

        Product product2 = new Product();
        product2.setName("Smartphone");
        product2.setDescription("Latest smartphone with advanced features");
        product2.setPrice(new BigDecimal("699.99"));

        Product product3 = new Product();
        product3.setName("Headphones");
        product3.setDescription("Wireless noise-canceling headphones");
        product3.setPrice(new BigDecimal("199.99"));

        Product product4 = new Product();
        product4.setName("Tablet");
        product4.setDescription("10-inch tablet perfect for entertainment and work");
        product4.setPrice(new BigDecimal("399.99"));

        Product product5 = new Product();
        product5.setName("Smartwatch");
        product5.setDescription("Fitness tracking and notification smartwatch");
        product5.setPrice(new BigDecimal("299.99"));

        productRepository.saveAll(Arrays.asList(product1, product2, product3, product4, product5));

        System.out.println("Sample data loaded successfully!");
        System.out.println("Total products created: " + productRepository.count());
    }
}
