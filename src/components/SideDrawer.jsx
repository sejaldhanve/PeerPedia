// src/components/SideDrawer.js
import React from "react";
import { Drawer, List, ListItem, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";

const SideDrawer = ({ open, toggleDrawer }) => {
  const menuItems = [
    "Feed",
    "Communities",
    "Resources",
    "Events",
    "Q&A",
    "Projects",
    "Account",
  ];

  return (
    <Drawer anchor="left" open={open} onClose={toggleDrawer(false)}>
      <List sx={{ width: 250 }}>
        {menuItems.map((text, index) => (
          <ListItem
            button
            key={index}
            component={Link}
            to={`/${text.toLowerCase().replace("&", "and").replace(/\s+/g, "")}`}
            onClick={toggleDrawer(false)}
          >
            <ListItemText primary={text} />
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default SideDrawer;
