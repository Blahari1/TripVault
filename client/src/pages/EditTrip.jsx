import TripForm from "../components/TripForm";
import "../styles/tripForm.css";

export default function EditTrip({ trip, close, refresh }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Edit Trip</h2>

        <TripForm editTrip={trip} close={close} refresh={refresh} />
      </div>
    </div>
  );
}
