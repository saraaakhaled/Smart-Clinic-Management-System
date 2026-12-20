
import React, { useEffect, useState } from "react";

const API = "http://localhost:8080/api";

export default function App() {
  const [email, setEmail] = useState("patient@clinic.test");
  const [password, setPassword] = useState("Patient123!");
  const [role, setRole] = useState("");
  const [token, setToken] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");

  const [doctorForm, setDoctorForm] = useState({
    name: "", email: "", speciality: "", phone: "", availableTime: ""
  });

  const [booking, setBooking] = useState({
    doctorId: "1", date: "", time: "", reason: ""
  });

  const [patientId, setPatientId] = useState("1");
  const [doctorId, setDoctorId] = useState("1");

  async function request(path, options = {}) {
    const response = await fetch(API + path, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers
      }
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    return response.json();
  }

  async function login(e) {
    e.preventDefault();
    try {
      const data = await request("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      setToken(data.token);
      setRole(data.role);
      setNotice("Welcome to Smart Clinic!");
    } catch {
      setNotice("Cannot connect to backend.");
    }
  }

  async function loadDoctors() {
    try {
      setDoctors(await request("/doctors"));
    } catch {
      setNotice("Could not load doctors.");
    }
  }

  async function searchDoctors() {
    try {
      setDoctors(await request(
        "/doctors/search?name=" + encodeURIComponent(query)
      ));
    } catch {
      setNotice("Search failed.");
    }
  }

  async function addDoctor(e) {
    e.preventDefault();
    try {
      await request("/doctors", {
        method: "POST",
        body: JSON.stringify(doctorForm)
      });
      setNotice("Doctor added successfully!");
      setDoctorForm({
        name: "", email: "", speciality: "", phone: "", availableTime: ""
      });
      loadDoctors();
    } catch {
      setNotice("Could not add doctor. Check the information.");
    }
  }

  async function loadAppointments(id, type) {
    try {
      const data = await request(`/appointments/${type}/${id}`);
      setAppointments(data);
    } catch {
      setNotice("Could not load appointments.");
    }
  }

  async function bookAppointment(e) {
    e.preventDefault();
    try {
      await request("/appointments", {
        method: "POST",
        body: JSON.stringify({
          doctor: { id: Number(booking.doctorId) },
          patient: { id: Number(patientId) },
          appointmentDate: booking.date,
          appointmentTime: booking.time,
          reason: booking.reason,
          status: "BOOKED"
        })
      });
      setNotice("Appointment booked successfully!");
    } catch {
      setNotice("Booking failed. Check doctor and patient IDs.");
    }
  }

  useEffect(() => {
    if (token) loadDoctors();
  }, [token]);

  if (!token) {
    return (
      <div className="login card">
        <h1>Smart Clinic</h1>
        <p>Clinic Management System</p>
        <form onSubmit={login}>
          <label>Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} />
          <label>Password</label>
          <input type="password" value={password}
            onChange={e => setPassword(e.target.value)} />
          <button className="primary">Sign in</button>
        </form>
        <p className="hint">
          Demo accounts: admin@clinic.test · doctor@clinic.test · patient@clinic.test
        </p>
        {notice && <p>{notice}</p>}
      </div>
    );
  }

  return (
    <div className="shell">
      <aside>
        <h2>✚ SmartClinic</h2>
        <p>MANAGEMENT SYSTEM</p>
        <nav>
          <button onClick={() => { setRole("ADMIN"); setNotice(""); }}>Admin Portal</button>
          <button onClick={() => { setRole("DOCTOR"); setNotice(""); }}>Doctor Portal</button>
          <button onClick={() => { setRole("PATIENT"); setNotice(""); }}>Patient Portal</button>
        </nav>
        <button className="outline" onClick={() => {
          setToken(""); setRole(""); setAppointments([]);
        }}>Sign out</button>
      </aside>

      <main>
        <header>
          <div>
            <small>SMART CLINIC WORKSPACE</small>
            <h1>{role} Dashboard</h1>
          </div>
          <span className="status">System Online</span>
        </header>

        {notice && <p className="notice">{notice}</p>}

        <section className="stats">
          <div className="card"><small>DOCTORS</small><h2>{doctors.length}</h2></div>
          <div className="card"><small>APPOINTMENTS LOADED</small><h2>{appointments.length}</h2></div>
          <div className="card"><small>YOUR ROLE</small><h2>{role}</h2></div>
        </section>

        {role === "ADMIN" && (
          <section className="card">
            <h2>Add a Doctor</h2>
            <form onSubmit={addDoctor}>
              {["name", "email", "speciality", "phone", "availableTime"].map(field => (
                <label key={field}>
                  {field}
                  <input required value={doctorForm[field]}
                    placeholder={field}
                    onChange={e => setDoctorForm({
                      ...doctorForm, [field]: e.target.value
                    })} />
                </label>
              ))}
              <button className="primary">Add Doctor</button>
            </form>
            <h2>Doctor Directory</h2>
            <button className="outline" onClick={loadDoctors}>Refresh Doctors</button>
            <DoctorList doctors={doctors} />
          </section>
        )}

        {role === "DOCTOR" && (
          <section className="card">
            <h2>My Patient Appointments</h2>
            <label>Doctor ID</label>
            <input value={doctorId} onChange={e => setDoctorId(e.target.value)} />
            <button className="primary"
              onClick={() => loadAppointments(doctorId, "doctor")}>
              Load My Appointments
            </button>
            <AppointmentList appointments={appointments} />
          </section>
        )}

        {role === "PATIENT" && (
          <>
            <section className="card">
              <h2>Find a Doctor</h2>
              <div className="search">
                <input placeholder="Doctor name" value={query}
                  onChange={e => setQuery(e.target.value)} />
                <button className="primary" onClick={searchDoctors}>Search</button>
                <button className="outline" onClick={loadDoctors}>All Doctors</button>
              </div>
              <DoctorList doctors={doctors} />
            </section>

            <section className="card">
              <h2>Book an Appointment</h2>
              <form onSubmit={bookAppointment}>
                <label>Patient ID</label>
                <input value={patientId}
                  onChange={e => setPatientId(e.target.value)} required />
                <label>Doctor ID</label>
                <select value={booking.doctorId}
                  onChange={e => setBooking({...booking, doctorId: e.target.value})}>
                  {doctors.map(d => <option key={d.id} value={d.id}>
                    {d.name} (ID: {d.id})
                  </option>)}
                </select>
                <label>Date</label>
                <input type="date" required value={booking.date}
                  onChange={e => setBooking({...booking, date: e.target.value})} />
                <label>Time</label>
                <input type="time" required value={booking.time}
                  onChange={e => setBooking({...booking, time: e.target.value})} />
                <label>Reason</label>
                <input value={booking.reason}
                  onChange={e => setBooking({...booking, reason: e.target.value})} />
                <button className="primary">Book Appointment</button>
              </form>
            </section>

            <section className="card">
              <h2>My Appointments</h2>
              <button className="primary"
                onClick={() => loadAppointments(patientId, "patient")}>
                Load My Appointments
              </button>
              <AppointmentList appointments={appointments} />
            </section>
          </>
        )}
      </main>
    </div>
  );
}

function DoctorList({ doctors }) {
  return <div className="doctorlist">
    {doctors.map(d => (
      <article key={d.id}>
        <div className="avatar">DR</div>
        <div>
          <b>{d.name}</b>
          <p>{d.speciality} · {d.availableTime}</p>
          <small>{d.email} · {d.phone}</small>
        </div>
      </article>
    ))}
    {doctors.length === 0 && <p>No doctors found.</p>}
  </div>;
}

function AppointmentList({ appointments }) {
  return <div className="doctorlist">
    {appointments.map(a => (
      <article key={a.id}>
        <div>
          <b>{a.patient?.name || "Patient"} — {a.doctor?.name || "Doctor"}</b>
          <p>{a.appointmentDate} · {a.appointmentTime}</p>
          <small>{a.status} · {a.reason}</small>
        </div>
      </article>
    ))}
    {appointments.length === 0 && <p>No appointments loaded.</p>}
  </div>;
}
