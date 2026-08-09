import { useEffect, useState } from "react";
import toast from "react-hot-toast";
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

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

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

      setPreview(editTrip.coverImage || "");
    }
  }, [editTrip]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.name === "rating" ? Number(e.target.value) : e.target.value,
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    // Validate Image Size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5MB.");
      return;
    }

    // Validate Image Type
    const allowed = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

    if (!allowed.includes(file.type)) {
      toast.error("Only JPG, PNG and WEBP images are allowed.");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const validate = () => {
    if (!form.title.trim()) {
      toast.error("Trip title is required.");
      return false;
    }

    if (!form.destination.trim()) {
      toast.error("Destination is required.");
      return false;
    }

    if (
      form.startDate &&
      form.endDate &&
      new Date(form.startDate) > new Date(form.endDate)
    ) {
      toast.error("End date must be after the start date.");
      return false;
    }

    if (form.rating < 1 || form.rating > 5) {
      toast.error("Rating must be between 1 and 5.");
      return false;
    }

    return true;
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setLoading(true);

      let tripResponse;

      if (editTrip) {
        tripResponse = await API.put(`/trips/${editTrip._id}`, form);
      } else {
        tripResponse = await API.post("/trips", form);
      }

      const tripId = editTrip ? editTrip._id : tripResponse.data._id;

      // Upload Image
      if (image) {
        const data = new FormData();

        data.append("image", image);

        await API.post(`/trips/${tripId}/upload`, data, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
      }

      toast.success(
        editTrip ? "Trip updated successfully!" : "Trip created successfully!",
      );

      refresh();

      close();
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="trip-form" onSubmit={submit}>
      <input
        type="text"
        name="title"
        placeholder="Trip Title"
        value={form.title}
        onChange={handleChange}
      />

      <input
        type="text"
        name="destination"
        placeholder="Destination"
        value={form.destination}
        onChange={handleChange}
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
        placeholder="Write something about your trip..."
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

      <label>Cover Image</label>

      <input
        type="file"
        accept=".jpg,.jpeg,.png,.webp"
        onChange={handleImage}
      />

      {preview && <img src={preview} alt="Preview" className="image-preview" />}

      <div className="form-buttons">
        <button className="save" type="submit" disabled={loading}>
          {loading
            ? editTrip
              ? "Updating..."
              : "Creating..."
            : editTrip
              ? "Update Trip"
              : "Create Trip"}
        </button>

        <button
          type="button"
          className="cancel"
          onClick={close}
          disabled={loading}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
