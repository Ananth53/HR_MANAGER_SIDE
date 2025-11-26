import React from 'react';
import { useParams } from 'react-router-dom';
import { Box, Typography, Paper } from '@mui/material';

const JobDetails = () => {
  const { jobId } = useParams();

  // Replace this with API fetch
  const jobData = {
    id: jobId,
    title: 'Frontend Developer',
    summary: 'Responsible for UI development',
    date: '2025-09-01',
    createdBy: 'John Doe',
    status: 'Approved',
    description: 'Develop and maintain React applications.',
    tracking: [
      { step: 'Posted', date: '2025-08-30' },
      { step: 'Approved', date: '2025-09-01' },
    ],
  };

  return (
    <Box display="flex" gap={3} p={3}>
      {/* Left Side */}
      <Paper sx={{ flex: 1, p: 3 }}>
        <Typography variant="h6">Job Summary</Typography>
        <Typography><strong>Title:</strong> {jobData.title}</Typography>
        <Typography><strong>Date:</strong> {jobData.date}</Typography>
        <Typography><strong>Created By:</strong> {jobData.createdBy}</Typography>
        <Typography><strong>Status:</strong> {jobData.status}</Typography>
        <Typography mt={2}><strong>Description:</strong> {jobData.description}</Typography>
      </Paper>

      {/* Right Side - Job Tracking */}
      <Paper sx={{ width: 300, p: 3 }}>
        <Typography variant="h6" mb={2}>Job Tracking</Typography>
        {jobData.tracking.map((track, index) => (
          <Typography key={index}>
            {track.step} - {track.date}
          </Typography>
        ))}
      </Paper>
    </Box>
  );
};

export default JobDetails;
