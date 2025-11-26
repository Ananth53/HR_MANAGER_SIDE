import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  IconButton,
  Modal,
  TextField,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CancelIcon from '@mui/icons-material/Cancel';

const sampleApprovedJobs = [
  {
    id: 1,
    title: 'Frontend Developer',
    department: 'IT',
    postedBy: 'John Doe',
    createdAt: '2025-09-01',
  },
  {
    id: 2,
    title: 'HR Manager',
    department: 'HR',
    postedBy: 'Jane Smith',
    createdAt: '2025-08-25',
  },
];

const ApprovedJobs = () => {
  const [jobs, setJobs] = useState(sampleApprovedJobs); // replace with empty array to test "no approved jobs"
  const [openRejectModal, setOpenRejectModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [rejectComment, setRejectComment] = useState('');
  const navigate = useNavigate();

  const handleViewJob = (jobId) => {
    navigate(`/job-details/${jobId}`);
  };

  const handleRejectClick = (job) => {
    setSelectedJob(job);
    setOpenRejectModal(true);
  };

  const handleRejectSubmit = () => {
    console.log('Rejected Job:', selectedJob, 'Comment:', rejectComment);
    setOpenRejectModal(false);
    setRejectComment('');
    // Here you can call API to reject the job
  };

  const handleCloseModal = () => {
    setOpenRejectModal(false);
    setRejectComment('');
  };

  return (
    <Box p={3}>
      <Typography variant="h5" mb={3}>
        Approved Jobs
      </Typography>

      {jobs.length === 0 ? (
        <Box textAlign="center" mt={5}>
          <Typography variant="h6">No approved jobs</Typography>
        </Box>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Job Title</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Posted By</TableCell>
                <TableCell>Created At</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {jobs.map((job) => (
                <TableRow key={job.id}>
                  <TableCell>{job.title}</TableCell>
                  <TableCell>{job.department}</TableCell>
                  <TableCell>{job.postedBy}</TableCell>
                  <TableCell>{job.createdAt}</TableCell>
                  <TableCell>
                    <IconButton
                      color="primary"
                      onClick={() => handleViewJob(job.id)}
                    >
                      <VisibilityIcon />
                    </IconButton>
                    <IconButton
                      color="error"
                      onClick={() => handleRejectClick(job)}
                    >
                      <CancelIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Reject Modal */}
      <Modal open={openRejectModal} onClose={handleCloseModal}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 400,
            bgcolor: 'background.paper',
            p: 4,
            borderRadius: 2,
          }}
        >
          <Typography variant="h6" mb={2}>
            Reject Job: {selectedJob?.title}
          </Typography>
          <TextField
            label="Comment"
            fullWidth
            multiline
            rows={4}
            value={rejectComment}
            onChange={(e) => setRejectComment(e.target.value)}
          />
          <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
            <Button variant="outlined" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button variant="contained" color="error" onClick={handleRejectSubmit}>
              Reject
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default ApprovedJobs;
