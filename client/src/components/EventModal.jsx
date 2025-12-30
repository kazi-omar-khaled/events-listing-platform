import { useState, useEffect } from "react";
import "../CSS/EventModal.css";

const emptyForm = {
  title: "",
  date: "",
  time: "",
  location: "",
  category: "",
  description: ""
};

const EventModal = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [form, setForm] = useState(emptyForm);
  const [isValid, setIsValid] = useState(false);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (initialData) {
      
      setForm({
        title: initialData.title || "",
        date: initialData.date || "",
        time: initialData.time || "",
        location: initialData.location || "",
        category: initialData.category || "",
        description: initialData.description || ""
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialData]);

  useEffect(() => {
 
    const allFilled = Object.values(form).every(
      (v) => typeof v === "string" && v.trim() !== ""
    );
    setIsValid(allFilled);
  }, [form]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid) return;

    await onSubmit(form);

    setSuccess(initialData ? "Event updated!" : "Event is created!");

    setTimeout(() => {
      setSuccess("");
      onClose();
    }, 1200);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{initialData ? "Update Event" : "Create Event"}</h3>

        {success && <p className="success-msg">{success}</p>}

        <form onSubmit={handleSubmit}>
          <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
          <input type="date" name="date" value={form.date} onChange={handleChange} required />
          <input type="time" name="time" value={form.time} onChange={handleChange} required />
          <input name="location" placeholder="Location" value={form.location} onChange={handleChange} required />
          <input name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
          <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required />

          <div className="actions">
            <button
              type="submit"
              disabled={!isValid}
              className={`primary-btn ${!isValid ? "disabled" : ""}`}
            >
              Save
            </button>

            <button type="button" onClick={onClose} className="cancel-btn">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EventModal;
