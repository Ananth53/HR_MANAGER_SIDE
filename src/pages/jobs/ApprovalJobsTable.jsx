// import React, { useState, useEffect } from "react";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   IconButton,
//   Button,
//   Stack,
//   CircularProgress,
//   Box,
//   Typography,
//   Snackbar,
//   Alert,
// } from "@mui/material";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import JobDetailsModal from "./JobDetailsModal";
// import { getOpenJobStepsForEmployee } from "../../services/job";
// import { approveOrRejectJobStep } from "../../services/job";

// const ApprovalJobsTable = () => {
//   const [open, setOpen] = useState(false);
//   const [selectedJob, setSelectedJob] = useState(null);
//   const [jobs, setJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "success",
//   });

//   useEffect(() => {
//     fetchOpenJobSteps();
//   }, []);

//   const fetchOpenJobSteps = async () => {
//     try {
//       setLoading(true);
//       setError(null);
      
//       const employeeToken = localStorage.getItem("employeeToken") || "test-token";
//       const response = await getOpenJobStepsForEmployee(employeeToken);
      
//       if (response && response.jobSteps) {
//         const transformedJobs = response.jobSteps.map((jobStep, index) => ({
//           id: jobStep.jobStepId || index + 1,
//           title: jobStep.jobTitle || "No Title",
//           department: jobStep.department || "No Department",
//           workflow: jobStep.workflowName || "No Workflow",
//           status: "Pending",
//           description: `Step: ${jobStep.stepName} - Order: ${jobStep.stepOrder}`,
//           location: "Not specified",
//           experience: "Not specified",
//           jobToken: jobStep.jobToken,
//           workflowStepCode: jobStep.workflowCode, // Use workflowCode as workflowToken
//           workflowStepName: jobStep.stepName, // Using stepName as workflowStepCode (adjust if needed)
//           stepOrder: jobStep.stepOrder,
//           stepName: jobStep.stepName,
//           originalData: jobStep
//         }));
        
//         setJobs(transformedJobs);
//       } else {
//         setJobs([]);
//       }
//     } catch (err) {
//       console.error("Error fetching job steps:", err);
//       setError(err.message || "Failed to load job steps");
//       setJobs([
//         {
//           id: 1,
//           title: "Frontend Developer",
//           department: "Engineering",
//           workflow: "Developer Hiring Flow",
//           status: "Pending",
//           description: "Responsible for UI development using React.",
//           location: "Bangalore",
//           experience: "2-4 years",
//           jobToken: "mock-job-token-1",
//           workflowToken: "mock-workflow-code-1",
//           workflowStepCode: "STEP_001",
//         },
//         {
//           id: 2,
//           title: "HR Executive",
//           department: "Human Resources",
//           workflow: "HR Recruitment Flow",
//           status: "Pending",
//           description: "Handle employee onboarding and payroll.",
//           location: "Chennai",
//           experience: "1-3 years",
//           jobToken: "mock-job-token-2",
//           workflowToken: "mock-workflow-code-2",
//           workflowStepCode: "STEP_002",
//         },
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleView = (job) => {
//     setSelectedJob(job);
//     setOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setSelectedJob(null);
//   };

//   const handleSnackbarClose = () => {
//     setSnackbar({ ...snackbar, open: false });
//   };

//   const handleApprove = async (job) => {
//     try {
//       const employeeToken = localStorage.getItem("employeeToken") || "test-token";
      
//       const result = await approveOrRejectJobStep(
//         job.jobToken,
//         // job.workflowToken, // This is workflowCode from API response
//         job.workflowStepCode,
//         employeeToken,
//         "approve"
//       );

//       if (result) {
//         setJobs((prevJobs) =>
//           prevJobs.map((j) =>
//             j.id === job.id ? { ...j, status: "Approved" } : j
//           )
//         );
//         setSnackbar({
//           open: true,
//           message: result.message || "Job step approved successfully!",
//           severity: "success",
//         });
//         // Optionally refresh the list after successful action
//         setTimeout(() => {
//           fetchOpenJobSteps();
//         }, 1000);
//       }
//     } catch (error) {
//       console.error("Approval failed:", error);
//       setSnackbar({
//         open: true,
//         message: error.message || "Failed to approve job step",
//         severity: "error",
//       });
//     }
//   };

//   const handleReject = async (job) => {
//     try {
//       const employeeToken = localStorage.getItem("employeeToken") || "test-token";
      
//       const result = await approveOrRejectJobStep(
//           job.jobToken,
//         // job.workflowToken, // This is workflowCode from API response
//         job.workflowStepCode,
//         employeeToken,
//         "reject"
//       );

//       if (result) {
//         setJobs((prevJobs) =>
//           prevJobs.map((j) =>
//             j.id === job.id ? { ...j, status: "Rejected" } : j
//           )
//         );
//         setSnackbar({
//           open: true,
//           message: result.message || "Job step rejected successfully!",
//           severity: "success",
//         });
//         // Optionally refresh the list after successful action
//         setTimeout(() => {
//           fetchOpenJobSteps();
//         }, 1000);
//       }
//     } catch (error) {
//       console.error("Rejection failed:", error);
//       setSnackbar({
//         open: true,
//         message: error.message || "Failed to reject job step",
//         severity: "error",
//       });
//     }
//   };

//   if (loading) {
//     return (
//       <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
//         <CircularProgress />
//       </Box>
//     );
//   }

//   if (error) {
//     return (
//       <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
//         <Typography color="error">Error: {error}</Typography>
//       </Box>
//     );
//   }

//   return (
//     <>
//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Job Title</TableCell>
//               <TableCell>Department</TableCell>
//               <TableCell>Workflow</TableCell>
//               <TableCell>Status</TableCell>
//               <TableCell align="center">Action</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {jobs.map((job) => (
//               <TableRow key={job.id}>
//                 <TableCell>{job.title}</TableCell>
//                 <TableCell>{job.department}</TableCell>
//                 <TableCell>{job.workflow}</TableCell>
//                 <TableCell>{job.status}</TableCell>
//                 <TableCell align="center">
//                   <Stack direction="row" spacing={1} justifyContent="center">
//                     <IconButton
//                       color="primary"
//                       onClick={() => handleView(job)}
//                     >
//                       <VisibilityIcon />
//                     </IconButton>
//                     <Button
//                       variant="contained"
//                       color="success"
//                       size="small"
//                       onClick={() => handleApprove(job)}
//                       disabled={job.status !== "Pending"}
//                     >
//                       Approve
//                     </Button>
//                     <Button
//                       variant="contained"
//                       color="error"
//                       size="small"
//                       onClick={() => handleReject(job)}
//                       disabled={job.status !== "Pending"}
//                     >
//                       Reject
//                     </Button>
//                   </Stack>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* Job Details Modal */}
//       {selectedJob && (
//         <JobDetailsModal
//           open={open}
//           handleClose={handleClose}
//           job={selectedJob}
//         />
//       )}

//       {/* Snackbar for notifications */}
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={4000}
//         onClose={handleSnackbarClose}
//         anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
//       >
//         <Alert
//           onClose={handleSnackbarClose}
//           severity={snackbar.severity}
//           sx={{ width: "100%" }}
//         >
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </>
//   );
// };

// export default ApprovalJobsTable;



import React, { useState, useEffect } from "react";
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
  IconButton,
  CircularProgress,
  Snackbar,
  Alert,
  TablePagination,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import JobDetailsModal from "./JobDetailsModal";
import { getOpenJobStepsForEmployee } from "../../services/job";
import { approveOrRejectJobStep } from "../../services/job";

const ApprovalJobsTable = () => {
  const [open, setOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  
  // Pagination state
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    fetchOpenJobSteps();
  }, []);

  const fetchOpenJobSteps = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const employeeToken = localStorage.getItem("employeeToken") || "test-token";
      const response = await getOpenJobStepsForEmployee(employeeToken);
      
      if (response && response.jobSteps) {
        const transformedJobs = response.jobSteps.map((jobStep, index) => ({
          id: jobStep.jobStepId || index + 1,
          title: jobStep.jobTitle || "No Title",
          department: jobStep.department || "No Department",
          workflow: jobStep.workflowName || "No Workflow",
          status: "Pending",
          description: `Step: ${jobStep.stepName} - Order: ${jobStep.stepOrder}`,
          location: "Not specified",
          experience: "Not specified",
          jobToken: jobStep.jobToken,
          workflowStepCode: jobStep.workflowCode, // Use workflowCode as workflowToken
          workflowStepName: jobStep.stepName, // Using stepName as workflowStepCode (adjust if needed)
          stepOrder: jobStep.stepOrder,
          stepName: jobStep.stepName,
          originalData: jobStep
        }));
        
        setJobs(transformedJobs);
      } else {
        setJobs([]);
      }
    } catch (err) {
      console.error("Error fetching job steps:", err);
      setError(err.message || "Failed to load job steps");
      setJobs([
        {
          id: 1,
          title: "Frontend Developer",
          department: "Engineering",
          workflow: "Developer Hiring Flow",
          status: "Pending",
          description: "Responsible for UI development using React.",
          location: "Bangalore",
          experience: "2-4 years",
          jobToken: "mock-job-token-1",
          workflowToken: "mock-workflow-code-1",
          workflowStepCode: "STEP_001",
        },
        {
          id: 2,
          title: "HR Executive",
          department: "Human Resources",
          workflow: "HR Recruitment Flow",
          status: "Pending",
          description: "Handle employee onboarding and payroll.",
          location: "Chennai",
          experience: "1-3 years",
          jobToken: "mock-job-token-2",
          workflowToken: "mock-workflow-code-2",
          workflowStepCode: "STEP_002",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleView = (job) => {
    setSelectedJob(job);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedJob(null);
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleApprove = async (job) => {
    try {
      const employeeToken = localStorage.getItem("employeeToken") || "test-token";
      
      const result = await approveOrRejectJobStep(
        job.jobToken,
        job.workflowStepCode,
        employeeToken,
        "approve"
      );

      if (result) {
        setJobs((prevJobs) =>
          prevJobs.map((j) =>
            j.id === job.id ? { ...j, status: "Approved" } : j
          )
        );
        setSnackbar({
          open: true,
          message: result.message || "Job step approved successfully!",
          severity: "success",
        });
        // Optionally refresh the list after successful action
        setTimeout(() => {
          fetchOpenJobSteps();
        }, 1000);
      }
    } catch (error) {
      console.error("Approval failed:", error);
      setSnackbar({
        open: true,
        message: error.message || "Failed to approve job step",
        severity: "error",
      });
    }
  };

  const handleReject = async (job) => {
    try {
      const employeeToken = localStorage.getItem("employeeToken") || "test-token";
      
      const result = await approveOrRejectJobStep(
          job.jobToken,
        job.workflowStepCode,
        employeeToken,
        "reject"
      );

      if (result) {
        setJobs((prevJobs) =>
          prevJobs.map((j) =>
            j.id === job.id ? { ...j, status: "Rejected" } : j
          )
        );
        setSnackbar({
          open: true,
          message: result.message || "Job step rejected successfully!",
          severity: "success",
        });
        // Optionally refresh the list after successful action
        setTimeout(() => {
          fetchOpenJobSteps();
        }, 1000);
      }
    } catch (error) {
      console.error("Rejection failed:", error);
      setSnackbar({
        open: true,
        message: error.message || "Failed to reject job step",
        severity: "error",
      });
    }
  };

  // Handle pagination
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Calculate the jobs to display based on pagination
  const displayedJobs = jobs.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
          <Typography color="error">Error: {error}</Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box className="space-y-6">
        <Paper elevation={2}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "primary.main" }}>
                  <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                    Job Title
                  </TableCell>
                  <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                    Department
                  </TableCell>
                  <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                    Workflow
                  </TableCell>
                  <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                    Status
                  </TableCell>
                  <TableCell sx={{ color: "white", fontWeight: "bold" }} align="center">
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {jobs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                      <Typography variant="body1" color="textSecondary">
                        Currently no pending job approvals
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  displayedJobs.map((job) => (
                    <TableRow key={job.id} hover>
                      <TableCell>{job.title}</TableCell>
                      <TableCell>{job.department}</TableCell>
                      <TableCell>{job.workflow}</TableCell>
                      <TableCell>{job.status}</TableCell>
                      <TableCell align="center">
                        <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
                          <IconButton
                            color="primary"
                            size="small"
                            onClick={() => handleView(job)}
                          >
                            <VisibilityIcon />
                          </IconButton>
                          <Button
                            variant="contained"
                            color="success"
                            size="small"
                            onClick={() => handleApprove(job)}
                            disabled={job.status !== "Pending"}
                          >
                            Approve
                          </Button>
                          <Button
                            variant="contained"
                            color="error"
                            size="small"
                            onClick={() => handleReject(job)}
                            disabled={job.status !== "Pending"}
                          >
                            Reject
                          </Button>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
          
          {/* Only show pagination if there are jobs */}
          {jobs.length > 0 && (
            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={jobs.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{
                borderTop: "1px solid",
                borderColor: "divider",
              }}
            />
          )}
        </Paper>

        {/* Job Details Modal */}
        {selectedJob && (
          <JobDetailsModal
            open={open}
            handleClose={handleClose}
            job={selectedJob}
          />
        )}

        {/* Snackbar for notifications */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={handleSnackbarClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            onClose={handleSnackbarClose}
            severity={snackbar.severity}
            sx={{ width: "100%" }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </Container>
  );
};

export default ApprovalJobsTable;