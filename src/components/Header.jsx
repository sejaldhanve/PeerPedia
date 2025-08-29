// src/components/Header.js
import React from "react";
import { AppBar, Toolbar, IconButton, Box, InputBase } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ChatIcon from "@mui/icons-material/Chat";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SearchIcon from "@mui/icons-material/Search";

const Header = ({ toggleDrawer }) => {
  return (
    <AppBar position="static" className="appBar">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Left - Drawer */}
        <IconButton
          color="inherit"
          edge="start"
          onClick={toggleDrawer(true)}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        <h2 className="drawer_project_name">PeerPedia</h2>

        {/* Search Bar */}
        <Box
          sx={{
            flexGrow: 1,
            display: "flex",
            alignItems: "center",
            backgroundColor: "white",
            borderRadius: "20px",
            px: 2,
            maxWidth: 400,
            mx: 2,
          }}
        >
          <SearchIcon sx={{ color: "gray", mr: 1 }} />
          <InputBase placeholder="Search..." sx={{ flex: 1 }} />
        </Box>

        {/* Chat + Notifications */}
        <Box>
          <IconButton color="inherit" sx={{ ml: 1 }}>
            <ChatIcon />
          </IconButton>
          <IconButton color="inherit" sx={{ ml: 1 }}>
            <NotificationsIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
