import AppointmentsPage from "./pages/AppointmentsPage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <div>
      {/* Toast system for success/error messages */}
      <ToastContainer position="top-right" autoClose={2000} />

      {/* Main Page */}
      <AppointmentsPage />
    </div>
  );
}

export default App;
