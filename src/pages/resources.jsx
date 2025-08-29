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
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import StarIcon from "@mui/icons-material/Star";
import DownloadIcon from "@mui/icons-material/Download";
import DescriptionIcon from "@mui/icons-material/Description";
import "./resources.css";
import Header from "../components/Header";
import SideDrawer from "../components/SideDrawer";

// Sample data
const resources = [
  {
    title: "Data Structures & Algorithms Notes",
    type: "NOTES",
    subject: "Computer Science",
    author: "Alex Chen",
    date: "Aug 20, 2025",
    rating: 4.8,
    downloads: 245,
  },
  {
    title: "React.js Complete Guide",
    type: "PDF",
    subject: "Web Development",
    author: "Sarah Williams",
    date: "Aug 24, 2025",
    rating: 4.6,
    downloads: 189,
  },
];

const Resources = () => {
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

      <Box className="resources-container">
        {/* Heading */}
        <h2 className="heading">Resource Repository</h2>
        <p className="subheading">
          Share and discover study materials, notes, and educational resources
        </p>

        {/* Search + Filters + Upload Button */}
        <Box className="resources-actions">
          <TextField
            placeholder="Search resources..."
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

          <Select size="small" defaultValue="All" className="filter-select">
            <MenuItem value="All">All Types</MenuItem>
            <MenuItem value="NOTES">Notes</MenuItem>
            <MenuItem value="PDF">PDF</MenuItem>
          </Select>

          <Select size="small" defaultValue="All" className="filter-select">
            <MenuItem value="All">All Subjects</MenuItem>
            <MenuItem value="Computer Science">Computer Science</MenuItem>
            <MenuItem value="Web Development">Web Development</MenuItem>
          </Select>

          <Button
            variant="contained"
            color="primary"
            startIcon={<CloudUploadIcon />}
            className="upload-btn"
          >
            Upload Resource
          </Button>
        </Box>

        {/* Resources Grid */}
        <Box className="resources-grid">
          {resources.map((r, index) => (
            <Card key={index} className="resource-card">
              <CardContent>
                {/* Type Badge */}
                <Box className="resource-header">
                  <DescriptionIcon color="primary" fontSize="small" />
                  <span className="type-badge">{r.type}</span>
                </Box>

                {/* Title + Subject */}
                <Typography variant="h6" className="resource-title">
                  {r.title}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {r.subject}
                </Typography>

                {/* Author + Date */}
                <Box className="resource-author">
                  <Typography variant="body2" className="author-name">
                    {r.author}
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    {r.date}
                  </Typography>
                </Box>

                {/* Rating + Downloads */}
                <Box className="resource-stats">
                  <Box className="stat-item">
                    <StarIcon fontSize="small" className="star-icon" />
                    <Typography variant="body2">{r.rating}</Typography>
                  </Box>
                  <Box className="stat-item">
                    <DownloadIcon fontSize="small" color="action" />
                    <Typography variant="body2">{r.downloads}</Typography>
                  </Box>
                </Box>

                {/* Download Button */}
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<DownloadIcon />}
                  className="download-btn"
                  fullWidth
                >
                  Download
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </div>
  );
};

export default Resources;
