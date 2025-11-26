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
  TablePagination,
  CircularProgress,
  Alert,
  Chip,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ScheduleIcon from '@mui/icons-material/Schedule';
import CancelIcon from '@mui/icons-material/Cancel';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';

const RejectJobs = () => {
  // Mock data for rejected jobs
  const mockRejectedJobs = [
    {
      id: 1,
      jobToken: "JOB-001",
      title: "Frontend Developer",
      department: "Engineering",
      departmentName: "Engineering",
      status: "REJECTED",
      statusName: "Rejected",
      description: "Frontend developer position with React experience. We are looking for a skilled frontend developer to join our team.",
      location: "New York, NY",
      jobType: "Full-time",
      type: "Full-time",
      experience: "3-5 years",
      salaryRange: "$80,000 - $100,000",
      workflow: "Standard Hiring Process",
      createdBy: "John Smith",
      skills: ["React", "JavaScript", "HTML5", "CSS3", "TypeScript"],
      requirements: "Bachelor's degree in Computer Science or related field. 3+ years of experience in frontend development. Strong understanding of web technologies and responsive design.",
      steps: [
        { 
          stepId: 1, 
          stepName: "HR Screening", 
          statusName: "COMPLETED", 
          approvedBy: "Sarah Johnson",
          approvedAt: "2025-09-01"
        },
        { 
          stepId: 2, 
          stepName: "Technical Interview", 
          statusName: "COMPLETED", 
          approvedBy: "Mike Chen",
          approvedAt: "2025-09-03"
        },
        { 
          stepId: 3, 
          stepName: "Final Review", 
          statusName: "REJECTED", 
          approvedBy: "Lisa Wang",
          approvedAt: "2025-09-05"
        }
      ]
    },
    {
      id: 2,
      jobToken: "JOB-002",
      title: "UX Designer",
      department: "Design",
      departmentName: "Design",
      status: "REJECTED",
      statusName: "Rejected",
      description: "Senior UX designer with prototyping skills. Create amazing user experiences for our products.",
      location: "Remote",
      jobType: "Contract",
      type: "Contract",
      experience: "5-7 years",
      salaryRange: "$70,000 - $90,000",
      workflow: "Design Hiring Process",
      createdBy: "Emily Davis",
      skills: ["Figma", "Sketch", "Prototyping", "User Research", "Wireframing"],
      requirements: "Bachelor's degree in Design or related field. 5+ years of UX design experience. Portfolio required.",
      steps: [
        { 
          stepId: 1, 
          stepName: "Portfolio Review", 
          statusName: "COMPLETED", 
          approvedBy: "Design Lead",
          approvedAt: "2025-08-20"
        },
        { 
          stepId: 2, 
          stepName: "Design Challenge", 
          statusName: "REJECTED", 
          approvedBy: null,
          approvedAt: null
        }
      ]
    },
    {
      id: 3,
      jobToken: "JOB-003",
      title: "Data Analyst",
      department: "Data Science",
      departmentName: "Data Science",
      status: "REJECTED",
      statusName: "Rejected",
      description: "Data analyst with SQL and Python experience. Analyze and interpret complex data sets.",
      location: "Chicago, IL",
      jobType: "Full-time",
      type: "Full-time",
      experience: "2-4 years",
      salaryRange: "$75,000 - $95,000",
      workflow: "Data Team Process",
      createdBy: "Robert Brown",
      skills: ["SQL", "Python", "Excel", "Tableau", "Statistics"],
      requirements: "Bachelor's degree in Statistics, Mathematics, or related field. Experience with data visualization tools.",
      steps: [
        { 
          stepId: 1, 
          stepName: "Technical Screening", 
          statusName: "COMPLETED", 
          approvedBy: "Data Manager",
          approvedAt: "2025-09-10"
        },
        { 
          stepId: 2, 
          stepName: "Case Study", 
          statusName: "REJECTED", 
          approvedBy: null,
          approvedAt: null
        }
      ]
    },
    {
      id: 4,
      jobToken: "JOB-004",
      title: "Product Manager",
      department: "Product",
      departmentName: "Product",
      status: "REJECTED",
      statusName: "Rejected",
      description: "Product manager for mobile applications. Lead product development from conception to launch.",
      location: "San Francisco, CA",
      jobType: "Full-time",
      type: "Full-time",
      experience: "5-8 years",
      salaryRange: "$120,000 - $150,000",
      workflow: "Product Hiring Process",
      createdBy: "Michael Taylor",
      skills: ["Product Strategy", "Agile", "Roadmapping", "Stakeholder Management", "Analytics"],
      requirements: "MBA or related advanced degree preferred. 5+ years of product management experience. Technical background required.",
      steps: [
        { 
          stepId: 1, 
          stepName: "Initial Interview", 
          statusName: "COMPLETED", 
          approvedBy: "VP Product",
          approvedAt: "2025-08-15"
        },
        { 
          stepId: 2, 
          stepName: "Product Review", 
          statusName: "REJECTED", 
          approvedBy: null,
          approvedAt: null
        }
      ]
    }
  ];

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Pagination state
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Modal state
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load mock data on component mount
  useEffect(() => {
    fetchRejectedJobs();
  }, []);

  const fetchRejectedJobs = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Simulate API call delay
      setTimeout(() => {
        setJobs(mockRejectedJobs);
        setLoading(false);
      }, 800);
      
    } catch (err) {
      console.error('Failed to fetch rejected jobs:', err);
      setError(err.message || 'Failed to fetch rejected jobs');
      setJobs([]);
      setLoading(false);
    }
  };

  // Function to get color based on status
  const getStatusColor = (status) => {
    if (!status) return 'default';
    
    const statusUpper = status.toUpperCase();
    switch (statusUpper) {
      case 'COMPLETED':
      case 'APPROVED':
        return 'success';
      case 'IN_PROGRESS':
      case 'OPEN':
        return 'primary';
      case 'PENDING':
        return 'warning';
      case 'REJECTED':
        return 'error';
      default:
        return 'default';
    }
  };

  // Function to get status icon based on status
  const getStatusIcon = (status) => {
    if (!status) return <RadioButtonUncheckedIcon sx={{ color: 'grey.300', fontSize: '20px' }} />;
    
    const statusUpper = status.toUpperCase();
    switch (statusUpper) {
      case 'COMPLETED':
      case 'APPROVED':
        return <CheckCircleIcon sx={{ color: 'success.main', fontSize: '20px' }} />;
      case 'IN_PROGRESS':
      case 'OPEN':
        return <ScheduleIcon sx={{ color: 'primary.main', fontSize: '20px' }} />;
      case 'REJECTED':
        return <CancelIcon sx={{ color: 'error.main', fontSize: '20px' }} />;
      case 'PENDING':
        return <ScheduleIcon sx={{ color: 'warning.main', fontSize: '20px' }} />;
      default:
        return <RadioButtonUncheckedIcon sx={{ color: 'grey.300', fontSize: '20px' }} />;
    }
  };

  const handleView = async (job) => {
    setDetailsLoading(true);
    setError(null);
    
    try {
      // Simulate API call delay for job details
      setTimeout(() => {
        setSelectedJob(job);
        setDetailsLoading(false);
        setDetailsModalOpen(true);
      }, 300);
    } catch (err) {
      console.error('Failed to fetch job details:', err);
      setError(err.message || 'Failed to fetch job details');
      setSelectedJob(job);
      setDetailsLoading(false);
      setDetailsModalOpen(true);
    }
  };

  const handleReconsider = (id) => {
    console.log("Reconsidering job:", id);
    // In a real app, this would call an API to reconsider the job
    alert(`Job ${id} has been sent for reconsideration!`);
  };

  const handleDelete = (id) => {
    console.log("Deleting job:", id);
    // Remove the job from the local state
    setJobs(jobs.filter((job) => job.id !== id));
    alert(`Job ${id} has been deleted!`);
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
      <Container maxWidth="lg" sx={{ py: 4, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box className="space-y-6">
        <Typography variant="h5" gutterBottom>
          Rejected Jobs
        </Typography>
        
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        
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
                    <TableCell colSpan={4} align="center" sx={{ py: 3 }}>
                      <Typography variant="body1" color="textSecondary">
                        {error ? 'Error loading jobs' : 'No rejected jobs available'}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  displayedJobs.map((job) => (
                    <TableRow key={job.jobToken || job.id} hover>
                      <TableCell>{job.title}</TableCell>
                      <TableCell>{job.departmentName}</TableCell>
                      <TableCell>
                        <Chip 
                          label={job.statusName} 
                          color={getStatusColor(job.status)} 
                          size="small"
                        />
                      </TableCell>
                      <TableCell align="center">
                        <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
                          <IconButton
                            color="primary"
                            size="small"
                            onClick={() => handleView(job)}
                            disabled={detailsLoading}
                          >
                            <VisibilityIcon />
                          </IconButton>
                          <Button
                            variant="contained"
                            color="primary"
                            size="small"
                            onClick={() => handleReconsider(job.jobToken || job.id)}
                          >
                            Reconsider
                          </Button>
                          <IconButton
                            color="error"
                            size="small"
                            onClick={() => handleDelete(job.jobToken || job.id)}
                          >
                            <DeleteIcon />
                          </IconButton>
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
      </Box>

      {/* Job Details Modal with Old Design */}
      <Dialog 
        open={detailsModalOpen} 
        onClose={() => setDetailsModalOpen(false)} 
        maxWidth="lg" 
        fullWidth
      >
        <DialogTitle sx={{ m: 0, p: 2 }}>
          Job Details: {selectedJob?.title || "N/A"}
          <IconButton
            aria-label="close"
            onClick={() => setDetailsModalOpen(false)}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        
        <DialogContent dividers>
          {detailsLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
              <CircularProgress />
            </Box>
          ) : selectedJob ? (
            <Box sx={{ display: 'flex', gap: 3, mt: 1, flexDirection: { xs: 'column', md: 'row' } }}>
              {/* Left side: Job details */}
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Typography variant="h5" gutterBottom>{selectedJob.title}</Typography>
                  <Chip 
                    label={selectedJob.statusName} 
                    color={getStatusColor(selectedJob.status)} 
                    variant="filled"
                  />
                </Box>
                
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                  <Box>
                    <Typography variant="body2" color="textSecondary">Job ID</Typography>
                    <Typography variant="body1" gutterBottom>
                      {selectedJob.jobToken || selectedJob.id || "N/A"}
                    </Typography>
                  </Box>
                  
                  <Box>
                    <Typography variant="body2" color="textSecondary">Department</Typography>
                    <Typography variant="body1" gutterBottom>{selectedJob.department || "Not specified"}</Typography>
                  </Box>
                  
                  <Box>
                    <Typography variant="body2" color="textSecondary">Location</Typography>
                    <Typography variant="body1" gutterBottom>{selectedJob.location || "Not specified"}</Typography>
                  </Box>
                  
                  <Box>
                    <Typography variant="body2" color="textSecondary">Job Type</Typography>
                    <Typography variant="body1" gutterBottom>{selectedJob.jobType || "Not specified"}</Typography>
                  </Box>
                  
                  <Box>
                    <Typography variant="body2" color="textSecondary">Experience Level</Typography>
                    <Typography variant="body1" gutterBottom>{selectedJob.experience || "Not specified"}</Typography>
                  </Box>
                  
                  <Box>
                    <Typography variant="body2" color="textSecondary">Salary Range</Typography>
                    <Typography variant="body1" gutterBottom>{selectedJob.salaryRange || "Not specified"}</Typography>
                  </Box>
                  
                  <Box>
                    <Typography variant="body2" color="textSecondary">Workflow</Typography>
                    <Typography variant="body1" gutterBottom>{selectedJob.workflow || "Standard"}</Typography>
                  </Box>
                  
                  <Box>
                    <Typography variant="body2" color="textSecondary">Created By</Typography>
                    <Typography variant="body1" gutterBottom>{selectedJob.createdBy || "Admin User"}</Typography>
                  </Box>
                </Box>
                
                <Divider sx={{ my: 2 }} />
                
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="textSecondary" gutterBottom>Skills Required</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {selectedJob.skills && selectedJob.skills.length > 0 ? (
                      selectedJob.skills.map((skill, index) => (
                        <Chip key={index} label={skill} size="small" variant="outlined" />
                      ))
                    ) : (
                      <Typography variant="body2" color="textSecondary">No skills specified</Typography>
                    )}
                  </Box>
                </Box>
                
                <Divider sx={{ my: 2 }} />
                
                <Box>
                  <Typography variant="body2" color="textSecondary" gutterBottom>Description</Typography>
                  <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                    {selectedJob.description || "No description provided."}
                  </Typography>
                </Box>

                <Divider sx={{ my: 2 }} />
                
                <Box>
                  <Typography variant="body2" color="textSecondary" gutterBottom>Requirements</Typography>
                  <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                    {selectedJob.requirements || "No requirements provided."}
                  </Typography>
                </Box>
              </Box>
              
              {/* Right side: Job tracking */}
              <Box sx={{ flex: 1, bgcolor: 'background.paper', borderRadius: 1, p: 3, border: '1px solid', borderColor: 'divider' }}>
                <Typography variant="h6" gutterBottom>Approval Process</Typography>
                
                {(!selectedJob.steps || selectedJob.steps.length === 0) ? (
                  <Typography variant="body2" color="textSecondary" sx={{ textAlign: 'center', my: 4 }}>
                    No approval steps found
                  </Typography>
                ) : (
                  <Box sx={{ mt: 2 }}>
                    {selectedJob.steps.map((step, index) => (
                      <Box key={step.stepId || index} sx={{ position: 'relative', mb: 3 }}>
                        {index < selectedJob.steps.length - 1 && (
                          <Box
                            sx={{
                              position: 'absolute',
                              left: '10px',
                              top: '28px',
                              width: '2px',
                              height: '40px',
                              bgcolor: 'grey.200',
                              zIndex: 0
                            }}
                          />
                        )}
                        
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                          <Box sx={{ flexShrink: 0, zIndex: 1, mt: 0.5 }}>
                            {getStatusIcon(step.statusName)}
                          </Box>
                          
                          <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <Typography
                                variant="body2"
                                sx={{
                                  fontWeight: 'medium',
                                }}
                              >
                                {step.stepName}
                              </Typography>
                              
                              {step.approvedAt && (
                                <Typography variant="caption" color="text.secondary">
                                  {new Date(step.approvedAt).toLocaleDateString()}
                                </Typography>
                              )}
                            </Box>
                            
                            <Typography 
                              variant="caption" 
                              sx={{ 
                                display: 'block', 
                                mt: 0.5,
                              }}
                            >
                              Status: {step.statusName}
                            </Typography>
                            
                            {step.approvedBy && (
                              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                                Approved by: {step.approvedBy}
                              </Typography>
                            )}
                          </Box>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>
            </Box>
          ) : (
            <Typography>No job data available</Typography>
          )}
        </DialogContent>
        
        <DialogActions>
          <Button 
            onClick={() => setDetailsModalOpen(false)} 
            variant="contained" 
            color="primary"
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default RejectJobs;