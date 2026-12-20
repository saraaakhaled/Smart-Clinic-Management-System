# API curl examples (PowerShell)
```powershell
curl.exe http://localhost:8080/api/doctors
curl.exe -X POST http://localhost:8080/api/auth/login -H "Content-Type: application/json" -d '{"email":"patient@clinic.test","password":"Patient123!"}'
# After login, use returned token when authenticated endpoints are enabled:
curl.exe http://localhost:8080/api/appointments/patient/1
curl.exe "http://localhost:8080/api/doctors/search?speciality=Cardiology&time=09:00"
```
