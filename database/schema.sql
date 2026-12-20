CREATE DATABASE IF NOT EXISTS smart_clinic;
USE smart_clinic;
CREATE TABLE IF NOT EXISTS doctors (id BIGINT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(120) NOT NULL, email VARCHAR(160) NOT NULL UNIQUE, speciality VARCHAR(100) NOT NULL, phone VARCHAR(30), available_time VARCHAR(80), created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS patients (id BIGINT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(120) NOT NULL, email VARCHAR(160) NOT NULL UNIQUE, phone VARCHAR(30), date_of_birth DATE, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS admins (id BIGINT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(120) NOT NULL, email VARCHAR(160) NOT NULL UNIQUE, password_hash VARCHAR(255) NOT NULL);
CREATE TABLE IF NOT EXISTS appointments (id BIGINT PRIMARY KEY AUTO_INCREMENT, doctor_id BIGINT NOT NULL, patient_id BIGINT NOT NULL, appointment_date DATE NOT NULL, appointment_time TIME NOT NULL, status VARCHAR(30) NOT NULL DEFAULT 'BOOKED', reason VARCHAR(500), CONSTRAINT fk_appt_doctor FOREIGN KEY (doctor_id) REFERENCES doctors(id), CONSTRAINT fk_appt_patient FOREIGN KEY (patient_id) REFERENCES patients(id));
CREATE TABLE IF NOT EXISTS prescriptions (id BIGINT PRIMARY KEY AUTO_INCREMENT, appointment_id BIGINT NOT NULL, doctor_id BIGINT NOT NULL, patient_id BIGINT NOT NULL, medication VARCHAR(255) NOT NULL, instructions VARCHAR(1000), created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (appointment_id) REFERENCES appointments(id), FOREIGN KEY (doctor_id) REFERENCES doctors(id), FOREIGN KEY (patient_id) REFERENCES patients(id));
CREATE INDEX idx_appointment_date_doctor ON appointments(doctor_id, appointment_date);
CREATE INDEX idx_appointment_patient ON appointments(patient_id);
DELIMITER $$
CREATE PROCEDURE GetDailyAppointmentReportByDoctor(IN p_doctor_id BIGINT, IN p_date DATE)
BEGIN SELECT d.id doctor_id,d.name doctor_name,a.appointment_date,COUNT(a.id) total_appointments FROM doctors d LEFT JOIN appointments a ON a.doctor_id=d.id AND a.appointment_date=p_date WHERE d.id=p_doctor_id GROUP BY d.id,d.name,a.appointment_date; END$$
CREATE PROCEDURE GetDoctorWithMostPatientsByMonth(IN p_year INT, IN p_month INT)
BEGIN SELECT d.id doctor_id,d.name doctor_name,COUNT(DISTINCT a.patient_id) patient_count FROM doctors d JOIN appointments a ON a.doctor_id=d.id WHERE YEAR(a.appointment_date)=p_year AND MONTH(a.appointment_date)=p_month GROUP BY d.id,d.name ORDER BY patient_count DESC LIMIT 1; END$$
CREATE PROCEDURE GetDoctorWithMostPatientsByYear(IN p_year INT)
BEGIN SELECT d.id doctor_id,d.name doctor_name,COUNT(DISTINCT a.patient_id) patient_count FROM doctors d JOIN appointments a ON a.doctor_id=d.id WHERE YEAR(a.appointment_date)=p_year GROUP BY d.id,d.name ORDER BY patient_count DESC LIMIT 1; END$$
DELIMITER ;
