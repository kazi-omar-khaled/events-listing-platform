import Event from "../models/events.js";

export const createEvent = async (req, res) => {
  const { title, date, time, location, category, description } = req.body;

  const event = await Event.create({
    title,
    date,
    time,
    location,
    category,
    description,
    createdBy: req.user._id
  });

  res.status(201).json(event);
};

export const getMyEvents = async (req, res) => {
  const events = await Event.find({ createdBy: req.user._id });
  res.json(events);
};

export const updateEvent = async (req, res) => {
  const event = await Event.findById(req.params.id);

  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  if (event.createdBy.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Unauthorized" });
  }

  const updatedEvent = await Event.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updatedEvent);
};


export const deleteEvent = async (req, res) => {
  const event = await Event.findById(req.params.id);

  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  if (event.createdBy.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Unauthorized" });
  }

  await event.deleteOne();
  res.json({ message: "Event deleted successfully" });
};
