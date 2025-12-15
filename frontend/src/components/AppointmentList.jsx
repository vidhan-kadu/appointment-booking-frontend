export default function AppointmentList({ appointments, onDelete, onEdit }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        gap: "20px",
        marginTop: "20px",
      }}
    >
      {appointments.map((appt) => {
        const daysUntil = Math.ceil(
          (new Date(appt.appointment_date) - new Date()) /
            (1000 * 60 * 60 * 24)
        );

        return (
          <div
            key={appt.appointment_id}
            style={{
              background: "#111",
              border: "1px solid #333",
              padding: "15px",
              borderRadius: "10px",
              boxShadow: "0 0 10px rgba(255,255,255,0.1)",
            }}
          >
            <h3 style={{ margin: 0, color: "#4fc3f7" }}>{appt.patient_name}</h3>
            <p>Doctor: {appt.doctor_name}</p>
            <p>Date: {new Date(appt.appointment_date).toLocaleDateString()}</p>
            <p>Time: {appt.appointment_time}</p>
            <p>Status: {appt.status}</p>
            <p>Fee: ₹{appt.fee}</p>

            <p>
              Days Until Appointment:{" "}
              {daysUntil >= 0 ? daysUntil : "Past Appointment"}
            </p>

            {/* Buttons */}
            <button
              onClick={() => onEdit(appt)}
              style={{
                background: "#1976d2",
                color: "#fff",
                border: "none",
                padding: "8px 12px",
                marginRight: "10px",
                cursor: "pointer",
                borderRadius: "5px",
              }}
            >
              Edit
            </button>

            <button
              onClick={() => onDelete(appt.appointment_id)}
              style={{
                background: "#d32f2f",
                color: "#fff",
                border: "none",
                padding: "8px 12px",
                cursor: "pointer",
                borderRadius: "5px",
              }}
            >
              Delete
            </button>
          </div>
        );
      })}
    </div>
  );
}
