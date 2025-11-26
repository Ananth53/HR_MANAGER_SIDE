import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Modal,
  TextField,
  IconButton,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import { useNavigate } from "react-router-dom";

const PendingJobApprovals = () => {
  const navigate = useNavigate();

  // Dummy data for pending jobs
  const [pendingJobs, setPendingJobs] = useState([
    {
      id: 1,
      title: "Frontend Developer",
      department: "Engineering",
      postedBy: "John Doe",
      createdAt: "2025-09-01",
    },
    {
      id: 2,
      title: "UI/UX Designer",
      department: "Design",
      postedBy: "Jane Smith",
      createdAt: "2025-09-02",
    },
  ]);

  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [rejectComment, setRejectComment] = useState("");

  const handleView = (jobId) => {
    navigate(`/job-detail/${jobId}`);
  };

  const handleApprove = (jobId) => {
    // Implement approve logic here
    alert(`Job ID ${jobId} approved!`);
    setPendingJobs(pendingJobs.filter((job) => job.id !== jobId));
  };

  const handleReject = (jobId) => {
    setSelectedJobId(jobId);
    setRejectModalOpen(true);
  };

  const submitReject = () => {
    // Implement reject logic here
    alert(`Job ID ${selectedJobId} rejected with comment: ${rejectComment}`);
    setPendingJobs(pendingJobs.filter((job) => job.id !== selectedJobId));
    setRejectComment("");
    setRejectModalOpen(false);
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          Pending Job Approvals
        </Typography>

        {pendingJobs.length === 0 ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "200px",
              border: "1px dashed gray",
              mt: 4,
            }}
          >
            <Typography variant="h6" color="textSecondary">
              Currently no pending jobs
            </Typography>
          </Box>
        ) : (
          <TableContainer component={Paper} sx={{ mt: 2 }}>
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
                {pendingJobs.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell>{job.title}</TableCell>
                    <TableCell>{job.department}</TableCell>
                    <TableCell>{job.postedBy}</TableCell>
                    <TableCell>{job.createdAt}</TableCell>
                    <TableCell>
                      <IconButton
                        color="primary"
                        onClick={() => handleView(job.id)}
                      >
                        <VisibilityIcon />
                      </IconButton>
                      <IconButton
                        color="success"
                        onClick={() => handleApprove(job.id)}
                      >
                        <CheckCircleIcon />
                      </IconButton>
                      <IconButton
                        color="error"
                        onClick={() => handleReject(job.id)}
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

        {/* Reject Comment Modal */}
        <Modal
          open={rejectModalOpen}
          onClose={() => setRejectModalOpen(false)}
        >
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 400,
              bgcolor: "background.paper",
              p: 4,
              boxShadow: 24,
              borderRadius: 2,
            }}
          >
            <Typography variant="h6" gutterBottom>
              Reject Job
            </Typography>
            <TextField
              label="Comment"
              fullWidth
              multiline
              rows={4}
              value={rejectComment}
              onChange={(e) => setRejectComment(e.target.value)}
            />
            <Box sx={{ mt: 2, display: "flex", justifyContent: "flex-end" }}>
              <Button
                onClick={() => setRejectModalOpen(false)}
                sx={{ mr: 2 }}
              >
                Cancel
              </Button>
              <Button variant="contained" color="error" onClick={submitReject}>
                Reject
              </Button>
            </Box>
          </Box>
        </Modal>
      </Box>
    </Container>
  );
};

export default PendingJobApprovals;
