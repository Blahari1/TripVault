import TripForm from "../components/TripForm";
import "../styles/tripForm.css";

export default function CreateTrip({
  close,

  refresh,
}) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Create Trip</h2>

        <TripForm close={close} refresh={refresh} />
      </div>
    </div>
  );
}
