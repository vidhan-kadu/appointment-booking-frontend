import { useState, useEffect } from "react";
import { toast } from "react-toastify";

export default function EditAppointment({ appointment, onClose, onUpdated }) {
  const [form, setForm] = useState(null);

  useEffect(() => {
    if (appointment) setForm({ ...appointment });
  }, [appointment]);

  if (!form) return null;

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        `http://localhost:5000/api/appointments/${form.appointment_id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      if (res.ok) {
        toast.success("Appointment updated!");
        onUpdated();
        onClose();
      }
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <h2>Edit Appointment</h2>

      <input name="patient_name" value={form.patient_name} onChange={change} />
      <input name="doctor_name" value={form.doctor_name} onChange={change} />
      <input type="date" name="appointment_date" value={form.appointment_date} onChange={change} />
      <input type="time" name="appointment_time" value={form.appointment_time} onChange={change} />
      <input name="reason" value={form.reason} onChange={change} />
      <input type="number" name="fee" value={form.fee} onChange={change} />

      <select name="status" value={form.status} onChange={change}>
        <option value="Scheduled">Scheduled</option>
        <option value="Completed">Completed</option>
        <option value="Cancelled">Cancelled</option>
      </select>

      <div className="button-row">
        <button className="primary-btn" type="submit">Update</button>
        <button className="secondary-btn" type="button" onClick={onClose}>Close</button>
      </div>
    </form>
  );
}
