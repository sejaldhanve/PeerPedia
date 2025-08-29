// src/pages/Feed.js
import React, { useState } from "react";
import { Box, Button, Chip, Card, CardContent, Avatar } from "@mui/material";
import Header from "../components/Header";
import SideDrawer from "../components/SideDrawer";
import "./feed.css";

const Feed = () => {
  const [open, setOpen] = useState(false);

  const toggleDrawer = (state) => () => {
    setOpen(state);
  };

  return (
    <div>
      {/* Header */}
      <Header toggleDrawer={toggleDrawer} />

      {/* Drawer */}
      <SideDrawer open={open} toggleDrawer={toggleDrawer} />

      {/* Heading */}
      <h2 className="heading">Community Feed</h2>
      <p className="subheading">Stay connected with your fellow students</p>

      {/* Post Card */}
      <Card className="feed-card">
        <CardContent>
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <Avatar alt="Alex Chen">A</Avatar>
            <Box sx={{ ml: 2 }}>
              <h4 style={{ margin: 0 }}>Alex Chen</h4>
              <p style={{ margin: 0, color: "gray", fontSize: "14px" }}>
                Computer Science
              </p>
            </Box>
          </Box>

          <textarea
            className="post-input"
            placeholder="What's on your mind? Share your thoughts, ask questions, or showcase your projects..."
          />

          <Box sx={{ mt: 2, display: "flex", flexWrap: "wrap", gap: 1 }}>
            <Chip label="#WebDev" />
            <Chip label="#React" />
            <Chip label="#Question" />
          </Box>

          <Box sx={{ textAlign: "right", mt: 2 }}>
            <Button variant="contained" color="primary">
              + Post
            </Button>
          </Box>
        </CardContent>
      </Card>
    </div>
  );
};

export default Feed;
