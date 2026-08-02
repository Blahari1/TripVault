import TripForm from "../components/TripForm";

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
