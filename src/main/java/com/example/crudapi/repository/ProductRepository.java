package com.example.crudapi.repository;

import com.example.crudapi.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    // Find products by name (case-insensitive)
    List<Product> findByNameContainingIgnoreCase(String name);

    // Find products by price range
    List<Product> findByPriceBetween(BigDecimal minPrice, BigDecimal maxPrice);

    // Find products by name and price
    List<Product> findByNameContainingIgnoreCaseAndPriceBetween(String name, BigDecimal minPrice, BigDecimal maxPrice);

    // Custom query to find products with description
    @Query("SELECT p FROM Product p WHERE p.description IS NOT NULL AND p.description != ''")
    List<Product> findProductsWithDescription();

    // Custom query to find products by name pattern
    @Query("SELECT p FROM Product p WHERE LOWER(p.name) LIKE LOWER(CONCAT('%', :namePattern, '%'))")
    List<Product> findByNamePattern(@Param("namePattern") String namePattern);

    // Check if product exists by name
    boolean existsByName(String name);

    // Find product by name (exact match)
    Optional<Product> findByName(String name);
}
