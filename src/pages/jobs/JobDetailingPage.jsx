import React from "react";
import { Box, Container, Typography, Paper } from "@mui/material";
import { useParams } from "react-router-dom";

const JobDetailPage = () => {
  const { jobId } = useParams();

  // Fetch job details by ID from API or use dummy data
  const job = {
    id: jobId,
    title: "Frontend Developer",
    summary: "Responsible for building UI components",
    date: "2025-09-01",
    createdBy: "John Doe",
    status: "Pending",
    description: "We are looking for a frontend developer...",
    tracking: [
      { status: "Submitted", date: "2025-09-01" },
      { status: "Under Review", date: "2025-09-02" },
    ],
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Job Details
      </Typography>
      <Box sx={{ display: "flex", gap: 4 }}>
        {/* Left side */}
        <Paper sx={{ flex: 1, p: 3 }}>
          <Typography variant="h6">Job Summary</Typography>
          <Typography>{job.summary}</Typography>
          <Typography mt={2}>
            <strong>Date:</strong> {job.date}
          </Typography>
          <Typography>
            <strong>Created By:</strong> {job.createdBy}
          </Typography>
          <Typography>
            <strong>Status:</strong> {job.status}
          </Typography>
          <Typography mt={2}>
            <strong>Description:</strong> {job.description}
          </Typography>
        </Paper>

        {/* Right side */}
        <Paper sx={{ flex: 1, p: 3 }}>
          <Typography variant="h6">Job Tracking</Typography>
          {job.tracking.map((track, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mt: 1,
                p: 1,
                border: "1px solid #ddd",
                borderRadius: 1,
              }}
            >
              <Typography>{track.status}</Typography>
              <Typography>{track.date}</Typography>
            </Box>
          ))}
        </Paper>
      </Box>
    </Container>
  );
};

export default JobDetailPage;
