import AddAppointment from "../components/AddAppointment";
import AppointmentList from "../components/AppointmentList";
import EditAppointment from "../components/EditAppointment";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/appointments");
      const data = await res.json();
      setAppointments(data);
    } catch {
      toast.error("Failed to fetch appointments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const deleteAppointment = async (id) => {
    if (!window.confirm("Delete this appointment?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/appointments/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setAppointments((prev) =>
          prev.filter((appt) => appt.appointment_id !== id)
        );
        toast.success("Appointment deleted");
      }
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="container">
      {/* Header */}
      <div className="header-bar">
        <h1 className="page-title">Appointment Booking System</h1>
        <button className="primary-btn" onClick={() => setShowAddModal(true)}>
          + Add Appointment
        </button>
      </div>

      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <AppointmentList
          appointments={appointments}
          onDelete={deleteAppointment}
          onEdit={setSelectedAppointment}
        />
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <AddAppointment
              onAdded={() => {
                fetchAppointments();
                setShowAddModal(false);
              }}
              onClose={() => setShowAddModal(false)}
            />
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {selectedAppointment && (
        <div className="modal-overlay">
          <div className="modal-content">
            <EditAppointment
              appointment={selectedAppointment}
              onClose={() => setSelectedAppointment(null)}
              onUpdated={fetchAppointments}
            />
          </div>
        </div>
      )}
    </div>
  );
}
