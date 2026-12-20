# Smart Clinic Management System

Full-stack clinic management starter: Java 21, Spring Boot 3, React, MySQL 8, JWT-ready security structure, Docker and GitHub Actions.

## Run locally
1. Install Java 21, Maven, Node 20+, and Docker Desktop (or MySQL 8).
2. Start MySQL: `docker compose up -d db`.
3. Backend: `cd backend && mvn spring-boot:run` (API at http://localhost:8080).
4. Frontend: `cd frontend && npm install && npm run dev` (http://localhost:5173).
5. Demo seed data is inserted on backend startup. Demo credentials: `admin@clinic.test / Admin123!`, `doctor@clinic.test / Doctor123!`, `patient@clinic.test / Patient123!`.

This is an educational starter. Change demo passwords and JWT secret before any public deployment. Do not use real patient data.

## Main API
- `POST /api/auth/login` body `{ "email": "...", "password": "..." }`
- `GET /api/doctors`
- `GET /api/doctors/search?speciality=Cardiology&time=09:00`
- `POST /api/doctors` (admin)
- `GET /api/appointments/my` (patient or doctor; returns appointments for current user)
- `POST /api/appointments`
- `GET /api/prescriptions`
- `GET /api/admin/reports/daily?doctorId=1&date=2026-12-20`

For local demonstration, backend security uses HTTP Basic-compatible demo auth and role checks; JWT service is included as a separate service for the course requirement. The login endpoint returns a demo token. Replace with a production-grade authentication flow before deployment.
