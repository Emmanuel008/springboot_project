# Spring Boot CRUD API

A complete Spring Boot REST API with CRUD operations for managing products. This project demonstrates best practices for building a production-ready Spring Boot application.

## Features

- **CRUD Operations**: Create, Read, Update, and Delete products
- **Data Validation**: Input validation using Bean Validation
- **Exception Handling**: Global exception handling with proper HTTP status codes
- **Database**: H2 in-memory database with JPA/Hibernate
- **RESTful API**: RESTful endpoints following best practices
- **Search Functionality**: Search products by name and price range
- **Sample Data**: Pre-loaded sample products for testing
- **React Frontend**: Modern, responsive web interface

## Technology Stack

- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Data JPA**
- **H2 Database**
- **Maven**
- **Bean Validation**
- **React 18** (Frontend)
- **Axios** (HTTP Client)

## Project Structure

```
springBOOT/
├── pom.xml                           # Maven configuration
├── src/main/java/com/example/crudapi/
│   ├── CrudApiApplication.java      # Main application
│   ├── controller/ProductController.java
│   ├── service/ProductService.java
│   ├── repository/ProductRepository.java
│   ├── entity/Product.java
│   ├── dto/ProductRequest.java & ProductResponse.java
│   ├── exception/GlobalExceptionHandler.java
│   └── config/DataLoader.java
├── src/main/resources/application.properties
├── frontend/                         # React frontend application
│   ├── src/components/              # React components
│   ├── public/                      # Static files
│   ├── package.json                 # Frontend dependencies
│   └── start.sh                     # Frontend startup script
├── README.md                         # Comprehensive documentation
├── postman_collection.json          # Postman collection for testing
└── run.sh                           # Backend startup script
```

## Getting Started

### Prerequisites

- **Java 17** or higher
- **Maven 3.6** or higher
- **Node.js 16** or higher (for frontend)
- **npm** or **yarn** (for frontend)

### Running the Complete System

#### 1. Start the Spring Boot Backend

```bash
# From the root directory
./run.sh
```

Or manually:
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

#### 2. Start the React Frontend

```bash
# From the frontend directory
cd frontend
./start.sh
```

Or manually:
```bash
cd frontend
npm install
npm start
```

The frontend will start on `http://localhost:3000`

### Database Console

- H2 Console: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:testdb`
- Username: `sa`
- Password: `password`

## API Endpoints

### Product Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/products` | Create a new product |
| GET | `/api/products` | Get all products |
| GET | `/api/products/{id}` | Get product by ID |
| PUT | `/api/products/{id}` | Update product |
| DELETE | `/api/products/{id}` | Delete product |

### Search and Filter

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products/search?name={name}` | Search products by name |
| GET | `/api/products/search/price?min={min}&max={max}` | Search products by price range |
| GET | `/api/products/with-description` | Get products with description |

### Utility

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products/health` | Health check |

## Frontend Features

The React frontend provides a complete user interface for:

- **📋 Product List**: View all products in a responsive grid
- **🔍 Search & Filter**: Search by name/description and filter by price
- **➕ Add Products**: Create new products with form validation
- **✏️ Edit Products**: Update existing product information
- **👁️ Product Details**: View comprehensive product information
- **🗑️ Delete Products**: Remove products with confirmation
- **📱 Responsive Design**: Works on all devices

## API Examples

### Create a Product

```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Gaming Mouse",
    "description": "High-precision gaming mouse with RGB lighting",
    "price": 79.99
  }'
```

### Get All Products

```bash
curl -X GET http://localhost:8080/api/products
```

### Get Product by ID

```bash
curl -X GET http://localhost:8080/api/products/1
```

### Update a Product

```bash
curl -X PUT http://localhost:8080/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Gaming Mouse Pro",
    "description": "High-precision gaming mouse with RGB lighting and extra buttons",
    "price": 89.99
  }'
```

### Delete a Product

```bash
curl -X DELETE http://localhost:8080/api/products/1
```

### Search Products by Name

```bash
curl -X GET "http://localhost:8080/api/products/search?name=laptop"
```

### Search Products by Price Range

```bash
curl -X GET "http://localhost:8080/api/products/search/price?min=100&max=500"
```

## Data Model

### Product Entity

```java
@Entity
public class Product {
    private Long id;                    // Primary key
    private String name;                // Product name (required)
    private String description;         // Product description
    private BigDecimal price;           // Product price (required, positive)
    private LocalDateTime createdAt;    // Creation timestamp
    private LocalDateTime updatedAt;    // Last update timestamp
}
```

## Validation Rules

- **Name**: Required, cannot be blank
- **Price**: Required, must be positive
- **Description**: Optional

## Error Handling

The API includes comprehensive error handling:

- **400 Bad Request**: Validation errors or business rule violations
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Unexpected server errors

Error responses include detailed error messages and field-specific validation errors.

## Testing

### Run Tests

```bash
mvn test
```

### Manual Testing

1. Start the backend and frontend
2. Use the provided curl commands or a tool like Postman
3. Check the H2 console to verify data persistence
4. Test all CRUD operations through the web interface

### Postman Collection

Import the `postman_collection.json` file into Postman for easy API testing.

## Sample Data

The application automatically loads 5 sample products on startup:

1. Laptop - $999.99
2. Smartphone - $699.99
3. Headphones - $199.99
4. Tablet - $399.99
5. Smartwatch - $299.99

## Configuration

Key configuration options in `application.properties`:

- **Server Port**: 8080
- **Database**: H2 in-memory
- **JPA**: Hibernate with SQL logging enabled
- **Logging**: Debug level for development

## Development

### Adding New Features

1. Create entity classes in the `entity` package
2. Add DTOs in the `dto` package
3. Implement repository interfaces
4. Add business logic in service classes
5. Create REST endpoints in controllers
6. Add appropriate exception handling
7. Update frontend components as needed

### Code Style

- Follow Java naming conventions
- Use meaningful variable and method names
- Add comprehensive JavaDoc comments
- Implement proper exception handling
- Use validation annotations for DTOs

## Deployment

### JAR File

```bash
mvn clean package
java -jar target/crud-api-1.0.0.jar
```

### Frontend Build

```bash
cd frontend
npm run build
```

### Docker (Future Enhancement)

```dockerfile
FROM openjdk:17-jdk-slim
COPY target/crud-api-1.0.0.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java","-jar","/app.jar"]
```

## Troubleshooting

### Common Issues

1. **Backend won't start**
   - Check Java version (must be 17+)
   - Verify Maven is installed
   - Check port 8080 is available

2. **Frontend won't start**
   - Check Node.js version (must be 16+)
   - Verify npm is installed
   - Check port 3000 is available

3. **API connection errors**
   - Ensure backend is running on port 8080
   - Check CORS configuration
   - Verify network connectivity

4. **Database issues**
   - H2 console accessible at `/h2-console`
   - Check application.properties configuration
   - Verify database credentials

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or issues, please create an issue in the repository.

---

**Happy Product Managing! 🛍️✨**
