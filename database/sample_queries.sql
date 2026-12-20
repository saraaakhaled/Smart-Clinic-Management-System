USE smart_clinic;
SHOW TABLES;
SELECT * FROM patients LIMIT 5;
CALL GetDailyAppointmentReportByDoctor(1, CURRENT_DATE());
CALL GetDoctorWithMostPatientsByMonth(YEAR(CURRENT_DATE()), MONTH(CURRENT_DATE()));
CALL GetDoctorWithMostPatientsByYear(YEAR(CURRENT_DATE()));
