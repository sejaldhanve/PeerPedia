import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  TextField,
  InputAdornment,
  MenuItem,
  Select,
  Chip,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import GroupIcon from "@mui/icons-material/Group";
import "./communities.css";
import Header from "../components/Header";
import SideDrawer from "../components/SideDrawer";

const communities = [
  {
    name: "Web Developers",
    category: "Development",
    description:
      "A community for web developers to share knowledge and collaborate.",
    members: 432,
    joined: true,
  },
  {
    name: "AI/ML Enthusiasts",
    category: "Technology",
    description:
      "Exploring the fascinating world of Artificial Intelligence and ML.",
    members: 289,
    joined: false,
  },
  {
    name: "Competitive Programmers",
    category: "Programming",
    description:
      "Sharpen your problem-solving skills and compete in coding challenges.",
    members: 156,
    joined: true,
  },
];

const Communities = () => {
  const [open, setOpen] = useState(false); // Drawer state

  const toggleDrawer = (state) => () => {
    setOpen(state);
  };

  return (
    <div>
      {/* Header */}
      <Header toggleDrawer={toggleDrawer} />

      {/* Drawer */}
      <SideDrawer open={open} toggleDrawer={toggleDrawer} />

      <Box className="communities-container">
        {/* Heading */}
        <h2 className="heading">Community</h2>
        <p className="subheading">
          Connect with like-minded students and join communities
        </p>

        {/* Search + Filter + Button */}
        <Box className="communities-actions">
          <TextField
            placeholder="Search communities..."
            size="small"
            variant="outlined"
            className="search-input"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />

          <Select size="small" defaultValue="All" className="category-select">
            <MenuItem value="All">All Categories</MenuItem>
            <MenuItem value="Development">Development</MenuItem>
            <MenuItem value="Technology">Technology</MenuItem>
            <MenuItem value="Programming">Programming</MenuItem>
          </Select>

          <Button variant="contained" color="primary" className="create-btn">
            + Create Community
          </Button>
        </Box>

        {/* Communities Grid */}
        <Box className="communities-grid">
          {communities.map((c, index) => (
            <Card key={index} className="community-card">
              <Box className="community-banner"></Box>
              <CardContent>
                <Typography variant="h6" className="community-title">
                  {c.name}
                </Typography>
                <Chip
                  label={c.category}
                  size="small"
                  className="community-chip"
                />

                <Typography
                  variant="body2"
                  color="textSecondary"
                  className="community-desc"
                >
                  {c.description}
                </Typography>

                <Box className="community-footer">
                  <Box className="members-info">
                    <GroupIcon fontSize="small" sx={{ mr: 0.5 }} />
                    <Typography variant="body2">{c.members} members</Typography>
                  </Box>
                  {c.joined ? (
                    <Button variant="outlined" size="small">
                      Joined
                    </Button>
                  ) : (
                    <Button variant="contained" size="small">
                      Join
                    </Button>
                  )}
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </div>
  );
};

export default Communities;
