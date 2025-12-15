import { useState } from "react";
import { toast } from "react-toastify";

export default function AddAppointment({ onAdded, onClose }) {
  const [form, setForm] = useState({
    patient_name: "",
    doctor_name: "",
    appointment_date: "",
    appointment_time: "",
    reason: "",
    fee: "",
    status: "Scheduled",
  });

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        toast.success("Appointment added!");
        onAdded();
      }
    } catch {
      toast.error("Failed to add appointment");
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <h2>Add Appointment</h2>

      <input name="patient_name" placeholder="Patient Name" onChange={change} required />
      <input name="doctor_name" placeholder="Doctor Name" onChange={change} required />
      <input type="date" name="appointment_date" onChange={change} required />
      <input type="time" name="appointment_time" onChange={change} required />
      <input name="reason" placeholder="Reason" onChange={change} />
      <input type="number" name="fee" placeholder="Fee" onChange={change} required />

      <select name="status" onChange={change} value={form.status}>
        <option value="Scheduled">Scheduled</option>
        <option value="Completed">Completed</option>
        <option value="Cancelled">Cancelled</option>
      </select>

      <div className="button-row">
        <button className="primary-btn" type="submit">Save</button>
        <button className="secondary-btn" type="button" onClick={onClose}>Close</button>
      </div>
    </form>
  );
}
