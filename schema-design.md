# MySQL Schema Design

Database: `smart_clinic` (MySQL 8).

- `doctors`: doctor identity, speciality and available time.
- `patients`: patient identity and contact details.
- `admins`: administrator accounts and password hashes.
- `appointments`: links one patient to one doctor at a date/time; foreign keys enforce referential integrity.
- `prescriptions`: prescription linked to appointment, doctor and patient.

Relationships: Doctor 1-to-many Appointments; Patient 1-to-many Appointments; Appointment 1-to-many Prescriptions. Indexes support doctor/date reporting and patient appointment retrieval. Full DDL and stored procedures are in `database/schema.sql`.
