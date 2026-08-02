import { useEffect, useState } from "react";
import API from "../services/api";

export default function TripForm({ editTrip, close, refresh }) {
  const [form, setForm] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    description: "",
    rating: 5,
  });

  useEffect(() => {
    if (editTrip) {
      setForm({
        title: editTrip.title || "",
        destination: editTrip.destination || "",
        startDate: editTrip.startDate
          ? editTrip.startDate.substring(0, 10)
          : "",
        endDate: editTrip.endDate ? editTrip.endDate.substring(0, 10) : "",
        description: editTrip.description || "",
        rating: editTrip.rating || 5,
      });
    }
  }, [editTrip]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.name === "rating" ? Number(e.target.value) : e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      alert("Title is required.");
      return;
    }

    if (!form.destination.trim()) {
      alert("Destination is required.");
      return;
    }

    if (
      form.startDate &&
      form.endDate &&
      new Date(form.endDate) < new Date(form.startDate)
    ) {
      alert("End Date cannot be before Start Date.");
      return;
    }

    try {
      if (editTrip) {
        await API.put(`/trips/${editTrip._id}`, form);
      } else {
        await API.post("/trips", form);
      }

      refresh();
      close();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong.");
    }
  };

  return (
    <form onSubmit={submit}>
      <input
        type="text"
        name="title"
        placeholder="Trip Title"
        value={form.title}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="destination"
        placeholder="Destination"
        value={form.destination}
        onChange={handleChange}
        required
      />

      <label>Start Date</label>

      <input
        type="date"
        name="startDate"
        value={form.startDate}
        onChange={handleChange}
      />

      <label>End Date</label>

      <input
        type="date"
        name="endDate"
        value={form.endDate}
        onChange={handleChange}
      />

      <textarea
        rows="5"
        name="description"
        placeholder="Trip Description"
        value={form.description}
        onChange={handleChange}
      />

      <label>Rating</label>

      <select name="rating" value={form.rating} onChange={handleChange}>
        <option value={1}>⭐ 1</option>
        <option value={2}>⭐⭐ 2</option>
        <option value={3}>⭐⭐⭐ 3</option>
        <option value={4}>⭐⭐⭐⭐ 4</option>
        <option value={5}>⭐⭐⭐⭐⭐ 5</option>
      </select>

      <div className="form-buttons">
        <button className="save" type="submit">
          {editTrip ? "Update Trip" : "Create Trip"}
        </button>

        <button className="cancel" type="button" onClick={close}>
          Cancel
        </button>
      </div>
    </form>
  );
}
