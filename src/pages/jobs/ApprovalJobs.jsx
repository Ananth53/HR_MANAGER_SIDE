import React from "react";
import { Container, Typography, Box } from "@mui/material";
import ApprovalJobsTable from "./ApprovalJobsTable"; // adjust path if needed

const ApprovalJobs = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* <Box mb={3}>
        <Typography variant="h4" component="h1" gutterBottom>
          Approval Jobs
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here you can view all pending jobs, approve or reject them, and see
          detailed information about each job.
        </Typography>
      </Box> */}

      {/* Table Component */}
      <ApprovalJobsTable />
    </Container>
  );
};

export default ApprovalJobs;
