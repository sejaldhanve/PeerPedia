import React, { useState } from "react";
import { Box, Avatar, Typography, Button, Card, CardContent } from "@mui/material";
import Header from "../components/Header";
import SideDrawer from "../components/SideDrawer";
import "./account.css";

const Account = () => {
  const [open, setOpen] = useState(false);
  const toggleDrawer = (state) => () => setOpen(state);

  return (
    <div>
      {/* Header */}
      <Header toggleDrawer={toggleDrawer} />

      {/* Drawer */}
      <SideDrawer open={open} toggleDrawer={toggleDrawer} />

      <Box className="account-container">
        <Card className="account-card">
          <CardContent>
            {/* Profile Image */}
            <Avatar
              alt="User Avatar"
              src="https://via.placeholder.com/150"
              sx={{ width: 100, height: 100, margin: "0 auto" }}
            />

            {/* User Info */}
            <Typography variant="h6" align="center" sx={{ mt: 2 }}>
              Sejal Dhanve
            </Typography>
            <Typography variant="body2" color="textSecondary" align="center">
              sejal@example.com
            </Typography>

            {/* Actions */}
            <Box className="account-actions">
              <Button variant="contained" fullWidth>
                Edit Profile
              </Button>
              <Button variant="outlined" color="error" fullWidth sx={{ mt: 1 }}>
                Logout
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </div>
  );
};

export default Account;
