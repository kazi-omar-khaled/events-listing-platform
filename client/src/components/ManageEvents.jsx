import { useEffect, useState } from "react";
import "../CSS/ManageEvents.css";
import EventModal from "./EventModal";
import {
  fetchMyEvents,
  createEvent,
  updateEvent,
  deleteEvent
} from "../lib/api/events";

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  const loadEvents = async () => {
    const res = await fetchMyEvents();
    setEvents(res.data);
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleCreate = async (data) => {
    await createEvent(data);
    loadEvents();
  };

  const handleUpdate = async (data) => {
  await updateEvent(editingEvent._id, data);
  setEditingEvent(null);
  loadEvents();
};

  const handleDelete = async (id) => {
    if (window.confirm("Delete this event?")) {
      await deleteEvent(id);
      loadEvents();
    }
  };

  return (
    <section className="events">
      <div className="events-header">
        <h3>My Events</h3>
        <button
          className="primary-btn"
          onClick={() => {
            setEditingEvent(null);
            setModalOpen(true);
          }}
        >
          + New Event
        </button>
      </div>

      {events.map((event) => (
        <div className="event" key={event._id}>
          <div className="event-info">
            <div>
              <h4>{event.title}</h4>
              <span>
                <i class="fa-solid fa-calendar"></i> {event.date} - {event.time} - {event.location}
              </span>
            </div>

            <div className="actions">
              <button
                onClick={() => {
                  setEditingEvent(event);
                  setModalOpen(true);
                }}
              >
                <i class="fa-solid fa-pen-to-square"></i>
              </button>

              <button onClick={() => handleDelete(event._id)}>
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      ))}

      <EventModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={editingEvent ? handleUpdate : handleCreate}
        initialData={editingEvent}
      />
    </section>
  );
};

export default ManageEvents;
