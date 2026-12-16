# Local Community Helper – Spring Boot Backend

Requirements: JDK 17+ and Maven 3.9+ (or open the folder in IntelliJ / Eclipse / STS and run `LocalHelperApplication`).

    mvn spring-boot:run        # http://localhost:8080

- Database: H2 file DB (`./data/`), no setup. Console: http://localhost:8080/h2-console
  JDBC URL `jdbc:h2:file:./data/lch`, user `sa`, empty password.
- CORS is open for http://localhost:4200 (change `app.cors.origin`).
- Demo logins (password `password123`): user@demo.com (USER), ramesh@demo.com / amit@demo.com / sunita@demo.com (VENDOR)

## API
POST /api/auth/register | /api/auth/login
GET  /api/services?category=&location=&q= | /api/services/top-rated | /api/services/{id}
POST /api/bookings (USER)   GET /api/bookings/my (USER)   GET /api/bookings/vendor (VENDOR)
PATCH /api/bookings/{id}/status {status}   POST /api/bookings/{id}/review {rating,comment}
GET|PATCH /api/vendors/me/availability (VENDOR)   PUT /api/vendors/me/service (VENDOR)
