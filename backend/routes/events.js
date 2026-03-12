const router = require("express").Router();
const Event = require("../models/Event");
const auth = require("../middleware/auth");

// Get all events for user
router.get("/", auth, async (req, res) => {
  try {
    const events = await Event.find({ user: req.userId });
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Seed timetable (your actual schedule!)
router.post("/seed", auth, async (req, res) => {
  try {
    await Event.deleteMany({ user: req.userId });

    const timetable = [
      { title: "OS", subject: "os", type: "lecture", day: "Mon", startTime: "09:00", endTime: "09:55", color: "#e07070" },
      { title: "DBMS", subject: "dbms", type: "lecture", day: "Mon", startTime: "09:55", endTime: "10:50", color: "#a070e0" },
      { title: "Java", subject: "java", type: "lecture", day: "Mon", startTime: "10:50", endTime: "11:45", color: "#70abe0" },
      { title: "FCS", subject: "fcs", type: "lecture", day: "Mon", startTime: "11:45", endTime: "12:40", color: "#e0b070" },
      { title: "DBMS Lab", subject: "dbms", type: "lab", day: "Mon", startTime: "13:20", endTime: "16:05", color: "#a070e0" },

      { title: "OS", subject: "os", type: "lecture", day: "Tue", startTime: "09:00", endTime: "09:55", color: "#e07070" },
      { title: "Eng Theatre Lab", subject: "eng", type: "lab", day: "Tue", startTime: "09:55", endTime: "12:40", color: "#e09070" },
      { title: "DBMS", subject: "dbms", type: "lecture", day: "Tue", startTime: "13:20", endTime: "14:15", color: "#a070e0" },
      { title: "Comp Network", subject: "cn", type: "lecture", day: "Tue", startTime: "14:15", endTime: "15:10", color: "#60c8a8" },

      { title: "FCS", subject: "fcs", type: "lecture", day: "Wed", startTime: "09:00", endTime: "09:55", color: "#e0b070" },
      { title: "IP", subject: "java", type: "lab", day: "Wed", startTime: "09:55", endTime: "12:40", color: "#70abe0" },
      { title: "Comp Network", subject: "cn", type: "lecture", day: "Wed", startTime: "13:20", endTime: "14:15", color: "#60c8a8" },
      { title: "DBMS", subject: "dbms", type: "lecture", day: "Wed", startTime: "14:15", endTime: "15:10", color: "#a070e0" },
      { title: "OS", subject: "os", type: "lecture", day: "Wed", startTime: "15:10", endTime: "16:05", color: "#e07070" },

      { title: "Java Lab", subject: "java", type: "lab", day: "Thu", startTime: "09:00", endTime: "12:40", color: "#70abe0" },
      { title: "TT", subject: "other", type: "other", day: "Thu", startTime: "13:20", endTime: "16:05", color: "#888888" },

      { title: "DBMS", subject: "dbms", type: "lecture", day: "Fri", startTime: "09:00", endTime: "09:55", color: "#a070e0" },
      { title: "Java", subject: "java", type: "lecture", day: "Fri", startTime: "09:55", endTime: "10:50", color: "#70abe0" },
      { title: "OS", subject: "os", type: "lecture", day: "Fri", startTime: "10:50", endTime: "11:45", color: "#e07070" },
      { title: "Comp Network", subject: "cn", type: "lecture", day: "Fri", startTime: "11:45", endTime: "12:40", color: "#60c8a8" },
      { title: "FCS", subject: "fcs", type: "lecture", day: "Fri", startTime: "13:20", endTime: "14:15", color: "#e0b070" },
      { title: "Java", subject: "java", type: "lecture", day: "Fri", startTime: "14:15", endTime: "15:10", color: "#70abe0" },
    ];

    const events = await Event.insertMany(
      timetable.map((e) => ({ ...e, user: req.userId }))
    );
    res.json({ message: "Timetable seeded!", count: events.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create event
router.post("/", auth, async (req, res) => {
  try {
    const event = await Event.create({ ...req.body, user: req.userId });
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update event
router.put("/:id", auth, async (req, res) => {
  try {
    const event = await Event.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      req.body,
      { new: true }
    );
    if (!event) return res.status(404).json({ error: "Event not found" });
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete event
router.delete("/:id", auth, async (req, res) => {
  try {
    await Event.findOneAndDelete({ _id: req.params.id, user: req.userId });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;