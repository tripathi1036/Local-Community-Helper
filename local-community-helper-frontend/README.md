# Local Community Helper – Angular Frontend
    npm install
    ng serve        # or: npm start  → http://localhost:4200

API base URL: `src/environments/environment.ts` (default http://localhost:8080/api).

## Assumed REST contract (adjust in core/services if yours differs)
- POST /auth/login {email,password} -> {id,name,email,role,token}
- POST /auth/register {name,email,password,role}
- GET  /services?category=&location=&q=   GET /services/{id}   GET /services/top-rated
- POST /bookings {serviceId,date,address,notes}
- GET  /bookings/my   GET /bookings/vendor
- PATCH /bookings/{id}/status {status}   (ACCEPTED|REJECTED|COMPLETED|CANCELLED)
- POST /bookings/{id}/review {rating,comment}
- GET/PATCH /vendors/me/availability {available}
