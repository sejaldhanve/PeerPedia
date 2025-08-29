import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Chip,
  LinearProgress,
} from "@mui/material";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PlaceIcon from "@mui/icons-material/Place";
import GroupIcon from "@mui/icons-material/Group";
import AddIcon from "@mui/icons-material/Add";
import "./event.css";
import Header from "../components/Header";
import SideDrawer from "../components/SideDrawer";

// Sample events
const events = [
  {
    title: "HackTheCode 2024",
    type: "Hackathon",
    description:
      "48-hour hackathon focusing on innovative solutions for social problems.",
    date: "September 10, 2025",
    time: "11:06 PM",
    venue: "Tech Hub, Main Building",
    registrations: 89,
    capacity: 100,
    organizer: "Computer Science Society",
    highlight: null, // no countdown badge
  },
  {
    title: "Machine Learning Workshop",
    type: "Workshop",
    description:
      "Introduction to ML algorithms and practical implementation.",
    date: "September 3, 2025",
    time: "11:06 PM",
    venue: "Lab 401, IT Building",
    registrations: 45,
    capacity: 50,
    organizer: "AI Club",
    highlight: "7 days left",
  },
];

const Events = () => {
  const [open, setOpen] = useState(false);
  const toggleDrawer = (state) => () => setOpen(state);

  return (
    <div>
      {/* Header */}
      <Header toggleDrawer={toggleDrawer} />

      {/* Drawer */}
      <SideDrawer open={open} toggleDrawer={toggleDrawer} />

      <Box className="events-container">
        {/* Heading */}
        <h2 className="heading">Events & Activities</h2>
        <p className="subheading">
          Discover upcoming hackathons, workshops, competitions, and seminars
        </p>

        {/* Filters + Create Button */}
        <Box className="events-actions">
          <Button variant="outlined">All Events</Button>
          <Button variant="outlined">Hackathons</Button>
          <Button variant="outlined">Workshops</Button>
          <Button variant="outlined">Competitions</Button>

          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            className="create-btn"
          >
            Create Event
          </Button>
        </Box>

        {/* Events Grid */}
        <Box className="events-grid">
          {events.map((e, index) => (
            <Card key={index} className="event-card">
              <CardContent>
                {/* Type & Badge */}
                <Box className="event-header">
                  <Chip
                    label={e.type}
                    size="small"
                    className="event-chip"
                    color="primary"
                  />
                  {e.highlight && (
                    <Chip
                      label={e.highlight}
                      size="small"
                      color="error"
                      className="event-badge"
                    />
                  )}
                </Box>

                {/* Title & Description */}
                <Typography variant="h6" className="event-title">
                  {e.title}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {e.description}
                </Typography>

                {/* Date & Venue */}
                <Box className="event-info">
                  <Box className="info-item">
                    <CalendarTodayIcon fontSize="small" />
                    <Typography variant="body2">
                      {e.date} <br />
                      {e.time}
                    </Typography>
                  </Box>
                  <Box className="info-item">
                    <PlaceIcon fontSize="small" />
                    <Typography variant="body2">{e.venue}</Typography>
                  </Box>
                </Box>

                {/* Registrations */}
                <Box className="registrations">
                  <Box className="reg-label">
                    <GroupIcon fontSize="small" />
                    <Typography variant="body2">Registrations</Typography>
                  </Box>
                  <Typography variant="body2">
                    {e.registrations}/{e.capacity}
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={(e.registrations / e.capacity) * 100}
                  className="progress-bar"
                />

                {/* Organizer */}
                <Typography
                  variant="body2"
                  color="textSecondary"
                  className="organizer"
                >
                  Organized by <strong>{e.organizer}</strong>
                </Typography>

                {/* Register Button */}
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  className="register-btn"
                >
                  Register Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </div>
  );
};

export default Events;
