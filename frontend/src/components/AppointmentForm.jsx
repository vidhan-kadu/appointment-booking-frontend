import { useState } from "react";
import API from "../services/api";

export default function AppointmentForm({ onSuccess }) {
  const [form, setForm] = useState({
    patient_name: "",
    doctor_name: "",
    appointment_date: "",
    appointment_time: "",
    reason: "",
    status: "Scheduled",
    fee: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/appointments", form);
      alert("Appointment created successfully!");
      setForm({
        patient_name: "",
        doctor_name: "",
        appointment_date: "",
        appointment_time: "",
        reason: "",
        status: "Scheduled",
        fee: "",
      });
      onSuccess(); 
    } catch (err) {
      console.error(err);
      alert("Error creating appointment.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        marginBottom: "20px",
      }}
    >
      <h2>Create Appointment</h2>

      <input
        type="text"
        name="patient_name"
        placeholder="Patient Name"
        value={form.patient_name}
        onChange={handleChange}
        required
      /><br /><br />

      <input
        type="text"
        name="doctor_name"
        placeholder="Doctor Name"
        value={form.doctor_name}
        onChange={handleChange}
        required
      /><br /><br />

      <input
        type="date"
        name="appointment_date"
        value={form.appointment_date}
        onChange={handleChange}
        required
      /><br /><br />

      <input
        type="time"
        name="appointment_time"
        value={form.appointment_time}
        onChange={handleChange}
        required
      /><br /><br />

      <input
        type="text"
        name="reason"
        placeholder="Reason"
        value={form.reason}
        onChange={handleChange}
      /><br /><br />

      <input
        type="number"
        name="fee"
        placeholder="Fee"
        value={form.fee}
        onChange={handleChange}
      /><br /><br />

      <button type="submit">Add Appointment</button>
    </form>
  );
}
