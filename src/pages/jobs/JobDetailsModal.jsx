// import React, { useState, useEffect } from 'react';
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   Box,
//   Typography,
//   Chip,
//   Divider,
//   Button,
//   IconButton,
//   CircularProgress,
//   Alert
// } from '@mui/material';
// import CloseIcon from '@mui/icons-material/Close';
// import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// import ScheduleIcon from '@mui/icons-material/Schedule';
// import CancelIcon from '@mui/icons-material/Cancel';
// import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';

// const JobDetailsModal = ({ open, handleClose, job }) => {
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [jobDetails, setJobDetails] = useState(null);
//   const [trackingSteps, setTrackingSteps] = useState([]);

//   useEffect(() => {
//     if (open && job?.jobToken) {
//       fetchJobDetails();
//     }
//   }, [open, job?.jobToken]);

//   const fetchJobDetails = async () => {
//     if (!job?.jobToken) return;
    
//     setLoading(true);
//     setError(null);
//     try {
//       // Replace this with your actual API call
//       // const response = await getJobStepsDetails(job.jobToken);
//       // if (response && response.job) {
//       //   setJobDetails(response.job);
//       //   setTrackingSteps(response.job.steps || []);
//       // }
      
//       // For now, using the passed job data directly
//       setJobDetails(job);
//       setTrackingSteps(job.steps || []);
//     } catch (err) {
//       console.error('Error fetching job details:', err);
//       setError(err.message || 'Failed to fetch job details');
//       // Fallback to the passed job data if API fails
//       setTrackingSteps(job.steps || []);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Use API data if available, otherwise fallback to passed job data
//   const displayJob = jobDetails || job;

//   // Function to get color based on status
//   const getStatusColor = (status) => {
//     if (!status) return 'default';
    
//     const statusUpper = status.toUpperCase();
//     switch (statusUpper) {
//       case 'COMPLETED':
//       case 'APPROVED':
//         return 'success';
//       case 'IN_PROGRESS':
//       case 'OPEN':
//         return 'primary';
//       case 'PENDING':
//         return 'warning';
//       case 'REJECTED':
//         return 'error';
//       default:
//         return 'default';
//     }
//   };

//   // Function to get status icon based on status
//   const getStatusIcon = (status) => {
//     if (!status) return <RadioButtonUncheckedIcon sx={{ color: 'grey.300', fontSize: '20px' }} />;
    
//     const statusUpper = status.toUpperCase();
//     switch (statusUpper) {
//       case 'COMPLETED':
//       case 'APPROVED':
//         return <CheckCircleIcon sx={{ color: 'success.main', fontSize: '20px' }} />;
//       case 'IN_PROGRESS':
//       case 'OPEN':
//         return <ScheduleIcon sx={{ color: 'primary.main', fontSize: '20px' }} />;
//       case 'REJECTED':
//         return <CancelIcon sx={{ color: 'error.main', fontSize: '20px' }} />;
//       case 'PENDING':
//         return <ScheduleIcon sx={{ color: 'warning.main', fontSize: '20px' }} />;
//       default:
//         return <RadioButtonUncheckedIcon sx={{ color: 'grey.300', fontSize: '20px' }} />;
//     }
//   };

//   if (!job) return null;

//   return (
//     <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth>
//       <DialogTitle sx={{ m: 0, p: 2 }}>
//         Job Details: {displayJob?.title || "N/A"}
//         <IconButton
//           aria-label="close"
//           onClick={handleClose}
//           sx={{
//             position: 'absolute',
//             right: 8,
//             top: 8,
//             color: (theme) => theme.palette.grey[500],
//           }}
//         >
//           <CloseIcon />
//         </IconButton>
//       </DialogTitle>
      
//       <DialogContent dividers>
//         {loading && (
//           <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
//             <CircularProgress />
//           </Box>
//         )}

//         {error && (
//           <Alert severity="error" sx={{ mb: 2 }}>
//             {error}
//           </Alert>
//         )}

//         {!loading && displayJob && (
//           <Box sx={{ display: 'flex', gap: 3, mt: 1, flexDirection: { xs: 'column', md: 'row' } }}>
//             {/* Left side: Job details */}
//             <Box sx={{ flex: 1 }}>
//               <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
//                 <Typography variant="h5" gutterBottom>{displayJob.title || "N/A"}</Typography>
//                 <Chip 
//                   label={displayJob.status || "DRAFT"} 
//                   color={getStatusColor(displayJob.status)} 
//                   variant="filled"
//                 />
//               </Box>
              
//               <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
//                 <Box>
//                   <Typography variant="body2" color="textSecondary">Job ID</Typography>
//                   <Typography variant="body1" gutterBottom>
//                     {displayJob.jobInfo?.id || displayJob.jobToken || displayJob.id || "N/A"}
//                   </Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography variant="body2" color="textSecondary">Department</Typography>
//                   <Typography variant="body1" gutterBottom>{displayJob.department || "Not specified"}</Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography variant="body2" color="textSecondary">Location</Typography>
//                   <Typography variant="body1" gutterBottom>{displayJob.location || "Not specified"}</Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography variant="body2" color="textSecondary">Job Type</Typography>
//                   <Typography variant="body1" gutterBottom>{displayJob.jobType || "Not specified"}</Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography variant="body2" color="textSecondary">Experience Level</Typography>
//                   <Typography variant="body1" gutterBottom>{displayJob.experience || "Not specified"}</Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography variant="body2" color="textSecondary">Salary Range</Typography>
//                   <Typography variant="body1" gutterBottom>{displayJob.salaryRange || "Not specified"}</Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography variant="body2" color="textSecondary">Workflow</Typography>
//                   <Typography variant="body1" gutterBottom>{displayJob.workflow || "Standard"}</Typography>
//                 </Box>
                
//                 <Box>
//                   <Typography variant="body2" color="textSecondary">Created By</Typography>
//                   <Typography variant="body1" gutterBottom>{displayJob.createdBy || "Admin User"}</Typography>
//                 </Box>
//               </Box>
              
//               <Divider sx={{ my: 2 }} />
              
//               <Box sx={{ mb: 2 }}>
//                 <Typography variant="body2" color="textSecondary" gutterBottom>Skills Required</Typography>
//                 <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
//                   {displayJob.skills && displayJob.skills.length > 0 ? (
//                     displayJob.skills.map((skill, index) => (
//                       <Chip key={index} label={skill} size="small" variant="outlined" />
//                     ))
//                   ) : (
//                     <Typography variant="body2" color="textSecondary">No skills specified</Typography>
//                   )}
//                 </Box>
//               </Box>
              
//               <Divider sx={{ my: 2 }} />
              
//               <Box>
//                 <Typography variant="body2" color="textSecondary" gutterBottom>Description</Typography>
//                 <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
//                   {displayJob.description || "No description provided."}
//                 </Typography>
//               </Box>
//             </Box>
            
//             {/* Right side: Job tracking */}
//             <Box sx={{ flex: 1, bgcolor: 'background.paper', borderRadius: 1, p: 3, border: '1px solid', borderColor: 'divider' }}>
//               <Typography variant="h6" gutterBottom>Approval Process</Typography>
              
//               {trackingSteps.length === 0 ? (
//                 <Typography variant="body2" color="textSecondary" sx={{ textAlign: 'center', my: 4 }}>
//                   No approval steps found
//                 </Typography>
//               ) : (
//                 <Box sx={{ mt: 2 }}>
//                   {trackingSteps.map((step, index) => (
//                     <Box key={step.stepId || index} sx={{ position: 'relative', mb: 3 }}>
//                       {index < trackingSteps.length - 1 && (
//                         <Box
//                           sx={{
//                             position: 'absolute',
//                             left: '10px',
//                             top: '28px',
//                             width: '2px',
//                             height: '40px',
//                             bgcolor: 'grey.200',
//                             zIndex: 0
//                           }}
//                         />
//                       )}
                      
//                       <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
//                         <Box sx={{ flexShrink: 0, zIndex: 1, mt: 0.5 }}>
//                           {getStatusIcon(step.statusName)}
//                         </Box>
                        
//                         <Box sx={{ flex: 1, minWidth: 0 }}>
//                           <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
//                             <Typography
//                               variant="body2"
//                               sx={{
//                                 fontWeight: 'medium',
//                               }}
//                             >
//                               {step.stepName}
//                             </Typography>
                            
//                             {step.approvedAt && (
//                               <Typography variant="caption" color="text.secondary">
//                                 {new Date(step.approvedAt).toLocaleDateString()}
//                               </Typography>
//                             )}
//                           </Box>
                          
//                           <Typography 
//                             variant="caption" 
//                             sx={{ 
//                               display: 'block', 
//                               mt: 0.5,
//                             }}
//                           >
//                             Status: {step.statusName}
//                           </Typography>
                          
//                           {step.approvedBy && (
//                             <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
//                               Approved by: {step.approvedBy}
//                             </Typography>
//                           )}
//                         </Box>
//                       </Box>
//                     </Box>
//                   ))}
//                 </Box>
//               )}
//             </Box>
//           </Box>
//         )}
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default JobDetailsModal;

// import React, { useState, useEffect } from 'react';
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   Box,
//   Typography,
//   Chip,
//   Divider,
//   Button,
//   IconButton,
//   CircularProgress,
//   Alert,
//   Tabs,
//   Tab
// } from '@mui/material';
// import CloseIcon from '@mui/icons-material/Close'; // Fixed import
// import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// import ScheduleIcon from '@mui/icons-material/Schedule';
// import CancelIcon from '@mui/icons-material/Cancel';
// import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';

// // Importing new icons
// import WorkIcon from '@mui/icons-material/Work';
// import LocationOnIcon from '@mui/icons-material/LocationOn';
// import SchoolIcon from '@mui/icons-material/School';
// import BusinessIcon from '@mui/icons-material/Business';
// import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
// import AccountTreeIcon from '@mui/icons-material/AccountTree';
// import PersonIcon from '@mui/icons-material/Person';
// import EventIcon from '@mui/icons-material/Event';
// import DescriptionIcon from '@mui/icons-material/Description';
// import CodeIcon from '@mui/icons-material/Code';
// import AssignmentIcon from '@mui/icons-material/Assignment';
// import BadgeIcon from '@mui/icons-material/Badge';
// import TitleIcon from '@mui/icons-material/Title';
// import TrackChangesIcon from '@mui/icons-material/TrackChanges';

// const JobDetailsModal = ({ open, handleClose, job }) => {
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [jobDetails, setJobDetails] = useState(null);
//   const [trackingSteps, setTrackingSteps] = useState([]);
//   const [activeTab, setActiveTab] = useState(0);

//   useEffect(() => {
//     if (open && job?.jobToken) {
//       fetchJobDetails();
//     }
//   }, [open, job?.jobToken]);

//   const fetchJobDetails = async () => {
//     if (!job?.jobToken) return;
    
//     setLoading(true);
//     setError(null);
//     try {
//       // Replace this with your actual API call
//       // const response = await getJobStepsDetails(job.jobToken);
//       // if (response && response.job) {
//       //   setJobDetails(response.job);
//       //   setTrackingSteps(response.job.steps || []);
//       // }
      
//       // For now, using the passed job data directly
//       setJobDetails(job);
//       setTrackingSteps(job.steps || []);
//     } catch (err) {
//       console.error('Error fetching job details:', err);
//       setError(err.message || 'Failed to fetch job details');
//       // Fallback to the passed job data if API fails
//       setTrackingSteps(job.steps || []);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleTabChange = (event, newValue) => {
//     setActiveTab(newValue);
//   };

//   // Use API data if available, otherwise fallback to passed job data
//   const displayJob = jobDetails || job;

//   // Function to get color based on status
//   const getStatusColor = (status) => {
//     if (!status) return 'default';
    
//     const statusUpper = status.toUpperCase();
//     switch (statusUpper) {
//       case 'COMPLETED':
//       case 'APPROVED':
//         return 'success';
//       case 'IN_PROGRESS':
//       case 'OPEN':
//         return 'primary';
//       case 'PENDING':
//         return 'warning';
//       case 'REJECTED':
//         return 'error';
//       default:
//         return 'default';
//     }
//   };

//   // Function to get status icon based on status
//   const getStatusIcon = (status) => {
//     if (!status) return <RadioButtonUncheckedIcon sx={{ color: 'grey.300', fontSize: '20px' }} />;
    
//     const statusUpper = status.toUpperCase();
//     switch (statusUpper) {
//       case 'COMPLETED':
//       case 'APPROVED':
//         return <CheckCircleIcon sx={{ color: 'success.main', fontSize: '20px' }} />;
//       case 'IN_PROGRESS':
//       case 'OPEN':
//         return <ScheduleIcon sx={{ color: 'primary.main', fontSize: '20px' }} />;
//       case 'REJECTED':
//         return <CancelIcon sx={{ color: 'error.main', fontSize: '20px' }} />;
//       case 'PENDING':
//         return <ScheduleIcon sx={{ color: 'warning.main', fontSize: '20px' }} />;
//       default:
//         return <RadioButtonUncheckedIcon sx={{ color: 'grey.300', fontSize: '20px' }} />;
//     }
//   };

//   if (!job) return null;

//   return (
//     <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth>
//       <DialogTitle sx={{ m: 0, p: 2 }}>
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//           <WorkIcon color="primary" />
//           <Typography variant="h6" component="span">
//             Job Details
//           </Typography>
//         </Box>
//         <IconButton
//           aria-label="close"
//           onClick={handleClose}
//           sx={{
//             position: 'absolute',
//             right: 8,
//             top: 8,
//             color: (theme) => theme.palette.grey[500],
//           }}
//         >
//           <CloseIcon />
//         </IconButton>
//       </DialogTitle>
      
//       <DialogContent dividers>
//         {loading && (
//           <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
//             <CircularProgress />
//           </Box>
//         )}

//         {error && (
//           <Alert severity="error" sx={{ mb: 2 }}>
//             {error}
//           </Alert>
//         )}

//         {!loading && displayJob && (
//           <Box sx={{ display: 'flex', gap: 3, mt: 1, flexDirection: { xs: 'column', md: 'row' } }}>
//             {/* Left side: Job details with tabs */}
//             <Box sx={{ flex: 2 }}>
//               {/* Job title and basic info */}
//               <Box sx={{ mb: 3 }}>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                     <TitleIcon color="primary" />
//                     <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
//                       {displayJob.title || "N/A"}
//                     </Typography>
//                   </Box>
//                   <Chip 
//                     label={displayJob.status || "DRAFT"} 
//                     color={getStatusColor(displayJob.status)} 
//                     variant="filled"
//                     sx={{ fontSize: '0.875rem', fontWeight: 'bold' }}
//                   />
//                 </Box>
                
//                 <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2 }}>
//                   {displayJob.experience && (
//                     <Box sx={{ display: 'flex', alignItems: 'center' }}>
//                       <SchoolIcon sx={{ mr: 1, color: 'primary.main', fontSize: '20px' }} />
//                       <Typography variant="body1" color="text.secondary" sx={{ mr: 1 }}>
//                         Experience:
//                       </Typography>
//                       <Typography variant="body1" fontWeight="medium">
//                         {displayJob.experience}
//                       </Typography>
//                     </Box>
//                   )}
                  
//                   {displayJob.location && (
//                     <Box sx={{ display: 'flex', alignItems: 'center' }}>
//                       <LocationOnIcon sx={{ mr: 1, color: 'primary.main', fontSize: '20px' }} />
//                       <Typography variant="body1" color="text.secondary" sx={{ mr: 1 }}>
//                         Location:
//                       </Typography>
//                       <Typography variant="body1" fontWeight="medium">
//                         {displayJob.location}
//                       </Typography>
//                     </Box>
//                   )}
                  
//                   {displayJob.jobType && (
//                     <Box sx={{ display: 'flex', alignItems: 'center' }}>
//                       <WorkIcon sx={{ mr: 1, color: 'primary.main', fontSize: '20px' }} />
//                       <Typography variant="body1" color="text.secondary" sx={{ mr: 1 }}>
//                         Job Type:
//                       </Typography>
//                       <Typography variant="body1" fontWeight="medium">
//                         {displayJob.jobType}
//                       </Typography>
//                     </Box>
//                   )}
//                 </Box>

//                 <Divider />
//               </Box>

//               {/* Tabs section */}
//               <Box sx={{ width: '100%' }}>
//                 <Tabs value={activeTab} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
//                   <Tab icon={<DescriptionIcon />} label="Job Details" />
//                   <Tab icon={<AssignmentIcon />} label="Job Description" />
//                   <Tab icon={<WorkIcon />} label="Poster" />
//                 </Tabs>

//                 {/* Tab content with fixed height container */}
//                 <Box sx={{ pt: 3, minHeight: '400px', height: '400px', overflow: 'auto' }}>
//                   {/* Job Details Tab */}
//                   {activeTab === 0 && (
//                     <Box sx={{ height: '100%' }}>
//                       <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
//                         <DescriptionIcon color="primary" />
//                         Job Information
//                       </Typography>
                      
//                       <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
//                         <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
//                           <BadgeIcon sx={{ color: 'primary.main', mt: 0.5, fontSize: '20px' }} />
//                           <Box>
//                             <Typography variant="body2" color="textSecondary" gutterBottom>
//                               Job ID
//                             </Typography>
//                             <Typography variant="body1" fontWeight="medium" sx={{ mb: 2 }}>
//                               {displayJob.jobInfo?.id || displayJob.jobToken || displayJob.id || "N/A"}
//                             </Typography>
//                           </Box>
//                         </Box>
                        
//                         <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
//                           <BusinessIcon sx={{ color: 'primary.main', mt: 0.5, fontSize: '20px' }} />
//                           <Box>
//                             <Typography variant="body2" color="textSecondary" gutterBottom>
//                               Department
//                             </Typography>
//                             <Typography variant="body1" fontWeight="medium" sx={{ mb: 2 }}>
//                               {displayJob.department || "Not specified"}
//                             </Typography>
//                           </Box>
//                         </Box>
                        
//                         <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
//                           <AttachMoneyIcon sx={{ color: 'primary.main', mt: 0.5, fontSize: '20px' }} />
//                           <Box>
//                             <Typography variant="body2" color="textSecondary" gutterBottom>
//                               Salary Range
//                             </Typography>
//                             <Typography variant="body1" fontWeight="medium" sx={{ mb: 2 }}>
//                               {displayJob.salaryRange || "Not specified"}
//                             </Typography>
//                           </Box>
//                         </Box>
                        
//                         <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
//                           <AccountTreeIcon sx={{ color: 'primary.main', mt: 0.5, fontSize: '20px' }} />
//                           <Box>
//                             <Typography variant="body2" color="textSecondary" gutterBottom>
//                               Workflow
//                             </Typography>
//                             <Typography variant="body1" fontWeight="medium" sx={{ mb: 2 }}>
//                               {displayJob.workflow || "Standard"}
//                             </Typography>
//                           </Box>
//                         </Box>
                        
//                         <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
//                           <PersonIcon sx={{ color: 'primary.main', mt: 0.5, fontSize: '20px' }} />
//                           <Box>
//                             <Typography variant="body2" color="textSecondary" gutterBottom>
//                               Created By
//                             </Typography>
//                             <Typography variant="body1" fontWeight="medium" sx={{ mb: 2 }}>
//                               {displayJob.createdBy || "Admin User"}
//                             </Typography>
//                           </Box>
//                         </Box>

//                         <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
//                           <EventIcon sx={{ color: 'primary.main', mt: 0.5, fontSize: '20px' }} />
//                           <Box>
//                             <Typography variant="body2" color="textSecondary" gutterBottom>
//                               Date Posted
//                             </Typography>
//                             <Typography variant="body1" fontWeight="medium" sx={{ mb: 2 }}>
//                               {displayJob.createdAt || displayJob.date || "Not specified"}
//                             </Typography>
//                           </Box>
//                         </Box>
//                       </Box>
//                     </Box>
//                   )}

//                   {/* Job Description Tab */}
//                   {activeTab === 1 && (
//                     <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
//                       {/* Job description with scrollable content */}
//                       <Box sx={{ mb: 3, flex: 1, overflow: 'auto' }}>
//                         <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 1 }}>
//                           <AssignmentIcon color="primary" />
//                           Job Description
//                         </Typography>
//                         <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
//                           {displayJob.description || "No description provided."}
//                         </Typography>
//                       </Box>

//                       <Divider sx={{ my: 2 }} />

//                       {/* Skills required */}
//                       <Box sx={{ flexShrink: 0 }}>
//                         <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 1 }}>
//                           <CodeIcon color="primary" />
//                           Skills Required
//                         </Typography>
//                         <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
//                           {displayJob.skills && displayJob.skills.length > 0 ? (
//                             displayJob.skills.map((skill, index) => (
//                               <Chip 
//                                 key={index} 
//                                 label={skill} 
//                                 variant="outlined" 
//                                 icon={<CodeIcon />}
//                                 sx={{ 
//                                   borderColor: 'primary.main',
//                                   color: 'primary.main',
//                                   fontWeight: 'medium'
//                                 }} 
//                               />
//                             ))
//                           ) : (
//                             <Typography variant="body2" color="textSecondary">
//                               No skills specified
//                             </Typography>
//                           )}
//                         </Box>
//                       </Box>
//                     </Box>
//                   )}

//                   {/* Poster Tab */}
//                   {activeTab === 2 && (
//                     <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
//                       <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 1 }}>
//                         <WorkIcon color="primary" />
//                         Job Poster
//                       </Typography>
//                       <Box 
//                         sx={{ 
//                           flex: 1,
//                           display: 'flex', 
//                           justifyContent: 'center', 
//                           alignItems: 'center', 
//                           border: '2px dashed',
//                           borderColor: 'divider',
//                           borderRadius: 1,
//                           p: 3,
//                           bgcolor: 'grey.50',
//                           overflow: 'hidden'
//                         }}
//                       >
//                         {displayJob.posterUrl ? (
//                           <img 
//                             src={displayJob.posterUrl} 
//                             alt="Job Poster" 
//                             style={{ 
//                               maxWidth: '100%', 
//                               maxHeight: '100%',
//                               objectFit: 'contain'
//                             }} 
//                           />
//                         ) : (
//                           <Typography variant="body1" color="text.secondary">
//                             No poster available for this job
//                           </Typography>
//                         )}
//                       </Box>
//                     </Box>
//                   )}
//                 </Box>
//               </Box>
//             </Box>
            
//             {/* Right side: Job tracking */}
//             <Box sx={{ flex: 1, bgcolor: 'background.paper', borderRadius: 1, p: 3, border: '1px solid', borderColor: 'divider', minHeight: '500px' }}>
//               <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 1 }}>
//                 <TrackChangesIcon color="primary" />
//                 Approval Process
//               </Typography>
              
//               {trackingSteps.length === 0 ? (
//                 <Typography variant="body2" color="textSecondary" sx={{ textAlign: 'center', my: 4 }}>
//                   No approval steps found
//                 </Typography>
//               ) : (
//                 <Box sx={{ mt: 2 }}>
//                   {trackingSteps.map((step, index) => (
//                     <Box key={step.stepId || index} sx={{ position: 'relative', mb: 3 }}>
//                       {index < trackingSteps.length - 1 && (
//                         <Box
//                           sx={{
//                             position: 'absolute',
//                             left: '10px',
//                             top: '28px',
//                             width: '2px',
//                             height: '40px',
//                             bgcolor: 'grey.200',
//                             zIndex: 0
//                           }}
//                         />
//                       )}
                      
//                       <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
//                         <Box sx={{ flexShrink: 0, zIndex: 1, mt: 0.5 }}>
//                           {getStatusIcon(step.statusName)}
//                         </Box>
                        
//                         <Box sx={{ flex: 1, minWidth: 0 }}>
//                           <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
//                             <Typography
//                               variant="body2"
//                               sx={{
//                                 fontWeight: 'medium',
//                               }}
//                             >
//                               {step.stepName}
//                             </Typography>
                            
//                             {step.approvedAt && (
//                               <Typography variant="caption" color="text.secondary">
//                                 {new Date(step.approvedAt).toLocaleDateString()}
//                               </Typography>
//                             )}
//                           </Box>
                          
//                           <Typography 
//                             variant="caption" 
//                             sx={{ 
//                               display: 'block', 
//                               mt: 0.5,
//                             }}
//                           >
//                             Status: {step.statusName}
//                           </Typography>
                          
//                           {step.approvedBy && (
//                             <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
//                               Approved by: {step.approvedBy}
//                             </Typography>
//                           )}
//                         </Box>
//                       </Box>
//                     </Box>
//                   ))}
//                 </Box>
//               )}
//             </Box>
//           </Box>
//         )}
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default JobDetailsModal;

// below code is badge


import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Box,
  Typography,
  Chip,
  Divider,
  Button,
  IconButton,
  CircularProgress,
  Alert,
  Tabs,
  Tab,
  Paper,
  Fade,
  LinearProgress,
  useTheme
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ScheduleIcon from '@mui/icons-material/Schedule';
import CancelIcon from '@mui/icons-material/Cancel';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';

// Importing icons
import WorkIcon from '@mui/icons-material/Work';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SchoolIcon from '@mui/icons-material/School';
import BusinessIcon from '@mui/icons-material/Business';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import PersonIcon from '@mui/icons-material/Person';
import EventIcon from '@mui/icons-material/Event';
import DescriptionIcon from '@mui/icons-material/Description';
import CodeIcon from '@mui/icons-material/Code';
import AssignmentIcon from '@mui/icons-material/Assignment';
import BadgeIcon from '@mui/icons-material/Badge';
import TitleIcon from '@mui/icons-material/Title';
import TrackChangesIcon from '@mui/icons-material/TrackChanges';
import FingerprintIcon from '@mui/icons-material/Fingerprint';
import ImageIcon from '@mui/icons-material/Image';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import VerifiedIcon from '@mui/icons-material/Verified';

const JobDetailsModal = ({ open, handleClose, job }) => {
  const theme = useTheme();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [jobDetails, setJobDetails] = useState(null);
  const [trackingSteps, setTrackingSteps] = useState([]);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    if (open && job?.jobToken) {
      fetchJobDetails();
    }
  }, [open, job?.jobToken]);

  const fetchJobDetails = async () => {
    if (!job?.jobToken) return;
    
    setLoading(true);
    setError(null);
    try {
      // Replace this with your actual API call
      // const response = await getJobStepsDetails(job.jobToken);
      // if (response && response.job) {
      //   setJobDetails(response.job);
      //   setTrackingSteps(response.job.steps || []);
      // }
      
      // For now, using the passed job data directly
      setJobDetails(job);
      setTrackingSteps(job.steps || []);
    } catch (err) {
      console.error('Error fetching job details:', err);
      setError(err.message || 'Failed to fetch job details');
      // Fallback to the passed job data if API fails
      setTrackingSteps(job.steps || []);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  // Use API data if available, otherwise fallback to passed job data
  const displayJob = jobDetails || job;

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
    if (!status) return <RadioButtonUncheckedIcon sx={{ fontSize: '20px' }} />;
    
    const statusUpper = status.toUpperCase();
    switch (statusUpper) {
      case 'COMPLETED':
      case 'APPROVED':
        return <CheckCircleIcon sx={{ fontSize: '20px' }} />;
      case 'IN_PROGRESS':
      case 'OPEN':
        return <ScheduleIcon sx={{ fontSize: '20px' }} />;
      case 'REJECTED':
        return <CancelIcon sx={{ fontSize: '20px' }} />;
      case 'PENDING':
        return <ScheduleIcon sx={{ fontSize: '20px' }} />;
      default:
        return <RadioButtonUncheckedIcon sx={{ fontSize: '20px' }} />;
    }
  };

  const getProgressPercentage = () => {
    if (!trackingSteps.length) return 0;
    const completedSteps = trackingSteps.filter(step => 
      step.statusName?.toUpperCase() === 'COMPLETED' || step.statusName?.toUpperCase() === 'APPROVED'
    ).length;
    return (completedSteps / trackingSteps.length) * 100;
  };

  const isStepCompleted = (status) => {
    return status?.toUpperCase() === 'COMPLETED' || status?.toUpperCase() === 'APPROVED';
  };

  const isStepInProgress = (status) => {
    return status?.toUpperCase() === 'IN_PROGRESS' || status?.toUpperCase() === 'OPEN';
  };

  const isStepRejected = (status) => {
    return status?.toUpperCase() === 'REJECTED';
  };

  if (!open || !job) return null;

  return (
    <Dialog 
      open={open} 
      onClose={handleClose} 
      maxWidth="lg" 
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: '0 8px 32px rgba(0,0,0,0.08)'
        }
      }}
    >
      <DialogTitle 
        sx={{ 
          m: 0, 
          p: 3,
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
            <Box 
              sx={{ 
                bgcolor: 'rgba(255,255,255,0.2)', 
                borderRadius: 2, 
                p: 1, 
                display: 'flex',
                backdropFilter: 'blur(10px)'
              }}
            >
              <WorkIcon sx={{ fontSize: 28 }} />
            </Box>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700, letterSpacing: '-0.5px' }}>
                Job Details
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, fontWeight: 400 }}>
                {displayJob?.title || "N/A"}
              </Typography>
            </Box>
          </Box>
        </Box>
        
        <Box
          sx={{
            position: 'absolute',
            top: -50,
            right: -50,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.1)',
            zIndex: 0
          }}
        />
        
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{
            position: 'absolute',
            right: 12,
            top: 12,
            color: 'white',
            bgcolor: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            '&:hover': {
              bgcolor: 'rgba(255,255,255,0.2)',
            }
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ p: 0, bgcolor: '#f8f9fa' }}>
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 8 }}>
            <Box sx={{ textAlign: 'center' }}>
              <CircularProgress size={60} thickness={4} />
              <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                Loading job details...
              </Typography>
            </Box>
          </Box>
        )}

        {error && (
          <Box sx={{ p: 3 }}>
            <Alert 
              severity="error" 
              sx={{ 
                borderRadius: 2,
                boxShadow: '0 2px 8px rgba(211,47,47,0.1)'
              }}
            >
              {error}
            </Alert>
          </Box>
        )}

        {!loading && displayJob && (
          <Fade in={!loading}>
            <Box sx={{ p: 3 }}>
              {/* Status Banner */}
              <Paper 
                elevation={0}
                sx={{ 
                  p: 3, 
                  mb: 3, 
                  borderRadius: 3,
                  background: `linear-gradient(135deg, ${theme.palette.primary.main}15 0%, ${theme.palette.primary.dark}15 100%)`,
                  border: '1px solid',
                  borderColor: 'divider'
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box 
                      sx={{ 
                        bgcolor: 'primary.main', 
                        borderRadius: 2, 
                        p: 1.5, 
                        display: 'flex',
                        boxShadow: `0 4px 12px ${theme.palette.primary.main}30`
                      }}
                    >
                      <TrendingUpIcon sx={{ color: 'white', fontSize: 32 }} />
                    </Box>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                        {displayJob.title || "N/A"}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
                        <Chip 
                          label={displayJob.status || "DRAFT"} 
                          color={getStatusColor(displayJob.status)} 
                          size="small"
                          icon={getStatusIcon(displayJob.status)}
                          sx={{ 
                            fontWeight: 700,
                            boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
                          }}
                        />
                        {displayJob.department && (
                          <Chip 
                            label={displayJob.department}
                            size="small"
                            variant="outlined"
                            icon={<BusinessIcon sx={{ fontSize: 16 }} />}
                          />
                        )}
                      </Box>
                    </Box>
                  </Box>
                  
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5, fontWeight: 500 }}>
                      Completion Progress
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <LinearProgress 
                        variant="determinate" 
                        value={getProgressPercentage()} 
                        sx={{ 
                          width: 120, 
                          height: 8, 
                          borderRadius: 1,
                          bgcolor: 'rgba(0,0,0,0.05)',
                          '& .MuiLinearProgress-bar': {
                            borderRadius: 1
                          }
                        }}
                      />
                      <Typography variant="body2" fontWeight="bold" color="primary">
                        {Math.round(getProgressPercentage())}%
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Paper>

              {/* Quick Info Cards */}
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 2, mb: 3 }}>
                {displayJob.experience && (
                  <Paper 
                    elevation={0}
                    sx={{ 
                      p: 2.5, 
                      borderRadius: 2,
                      border: '1px solid',
                      borderColor: 'divider',
                      transition: 'all 0.3s',
                      '&:hover': {
                        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                        transform: 'translateY(-2px)'
                      }
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ bgcolor: 'primary.main', borderRadius: 1.5, p: 1, display: 'flex' }}>
                        <SchoolIcon sx={{ color: 'white', fontSize: 24 }} />
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                          Experience
                        </Typography>
                        <Typography variant="body1" fontWeight="bold">
                          {displayJob.experience}
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>
                )}
                
                {displayJob.location && (
                  <Paper 
                    elevation={0}
                    sx={{ 
                      p: 2.5, 
                      borderRadius: 2,
                      border: '1px solid',
                      borderColor: 'divider',
                      transition: 'all 0.3s',
                      '&:hover': {
                        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                        transform: 'translateY(-2px)'
                      }
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ bgcolor: 'success.main', borderRadius: 1.5, p: 1, display: 'flex' }}>
                        <LocationOnIcon sx={{ color: 'white', fontSize: 24 }} />
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                          Location
                        </Typography>
                        <Typography variant="body1" fontWeight="bold">
                          {displayJob.location}
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>
                )}
                
                {displayJob.jobType && (
                  <Paper 
                    elevation={0}
                    sx={{ 
                      p: 2.5, 
                      borderRadius: 2,
                      border: '1px solid',
                      borderColor: 'divider',
                      transition: 'all 0.3s',
                      '&:hover': {
                        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                        transform: 'translateY(-2px)'
                      }
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ bgcolor: 'warning.main', borderRadius: 1.5, p: 1, display: 'flex' }}>
                        <WorkIcon sx={{ color: 'white', fontSize: 24 }} />
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                          Job Type
                        </Typography>
                        <Typography variant="body1" fontWeight="bold">
                          {displayJob.jobType}
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>
                )}
              </Box>

              {/* Main Content Area */}
              <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', lg: 'row' } }}>
                {/* Left Side - Tabbed Content */}
                <Paper 
                  elevation={0}
                  sx={{ 
                    flex: 2, 
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: 'divider',
                    overflow: 'hidden'
                  }}
                >
                  <Tabs 
                    value={activeTab} 
                    onChange={handleTabChange}
                    sx={{ 
                      borderBottom: 1, 
                      borderColor: 'divider',
                      bgcolor: `${theme.palette.primary.main}08`,
                      px: 2,
                      '& .MuiTab-root': {
                        fontWeight: 600,
                        textTransform: 'none',
                        fontSize: '0.95rem',
                        minHeight: 64
                      },
                      '& .Mui-selected': {
                        color: 'primary.main'
                      }
                    }}
                  >
                    <Tab icon={<DescriptionIcon />} iconPosition="start" label="Details" />
                    <Tab icon={<CodeIcon />} iconPosition="start" label="Description" />
                    <Tab icon={<ImageIcon />} iconPosition="start" label="Poster" />
                  </Tabs>

                  <Box sx={{ p: 3, minHeight: '450px', maxHeight: '450px', overflow: 'auto' }}>
                    {activeTab === 0 && (
                      <Fade in={activeTab === 0}>
                        <Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                            <VerifiedIcon color="primary" sx={{ fontSize: 28 }} />
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                              Job Information
                            </Typography>
                          </Box>
                          
                          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
                            <Paper elevation={0} sx={{ p: 2.5, bgcolor: '#f8f9fa', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <FingerprintIcon sx={{ color: 'primary.main', fontSize: 24 }} />
                                <Box sx={{ flex: 1 }}>
                                  <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                    Job ID
                                  </Typography>
                                  <Typography variant="body1" fontWeight="bold" sx={{ mt: 0.5, wordBreak: 'break-all' }}>
                                    {displayJob.jobInfo?.id || displayJob.jobToken || displayJob.id || "N/A"}
                                  </Typography>
                                </Box>
                              </Box>
                            </Paper>
                            
                            <Paper elevation={0} sx={{ p: 2.5, bgcolor: '#f8f9fa', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <BusinessIcon sx={{ color: 'success.main', fontSize: 24 }} />
                                <Box sx={{ flex: 1 }}>
                                  <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                    Department
                                  </Typography>
                                  <Typography variant="body1" fontWeight="bold" sx={{ mt: 0.5 }}>
                                    {displayJob.department || "Not specified"}
                                  </Typography>
                                </Box>
                              </Box>
                            </Paper>
                            
                            <Paper elevation={0} sx={{ p: 2.5, bgcolor: '#f8f9fa', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <AttachMoneyIcon sx={{ color: 'warning.main', fontSize: 24 }} />
                                <Box sx={{ flex: 1 }}>
                                  <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                    Salary Range
                                  </Typography>
                                  <Typography variant="body1" fontWeight="bold" sx={{ mt: 0.5 }}>
                                    {displayJob.salaryRange || "Not specified"}
                                  </Typography>
                                </Box>
                              </Box>
                            </Paper>
                            
                            <Paper elevation={0} sx={{ p: 2.5, bgcolor: '#f8f9fa', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <AccountTreeIcon sx={{ color: 'info.main', fontSize: 24 }} />
                                <Box sx={{ flex: 1 }}>
                                  <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                    Workflow
                                  </Typography>
                                  <Typography variant="body1" fontWeight="bold" sx={{ mt: 0.5 }}>
                                    {displayJob.workflow || "Standard"}
                                  </Typography>
                                </Box>
                              </Box>
                            </Paper>
                            
                            <Paper elevation={0} sx={{ p: 2.5, bgcolor: '#f8f9fa', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <PersonIcon sx={{ color: 'error.main', fontSize: 24 }} />
                                <Box sx={{ flex: 1 }}>
                                  <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                    Created By
                                  </Typography>
                                  <Typography variant="body1" fontWeight="bold" sx={{ mt: 0.5 }}>
                                    {displayJob.createdBy || "Admin User"}
                                  </Typography>
                                </Box>
                              </Box>
                            </Paper>

                            <Paper elevation={0} sx={{ p: 2.5, bgcolor: '#f8f9fa', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <EventIcon sx={{ color: 'secondary.main', fontSize: 24 }} />
                                <Box sx={{ flex: 1 }}>
                                  <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                    Date Posted
                                  </Typography>
                                  <Typography variant="body1" fontWeight="bold" sx={{ mt: 0.5 }}>
                                    {displayJob.createdAt || displayJob.date || "Not specified"}
                                  </Typography>
                                </Box>
                              </Box>
                            </Paper>
                          </Box>
                        </Box>
                      </Fade>
                    )}

                    {activeTab === 1 && (
                      <Fade in={activeTab === 1}>
                        <Box>
                          <Box sx={{ mb: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                              <DescriptionIcon color="primary" sx={{ fontSize: 28 }} />
                              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                Job Description
                              </Typography>
                            </Box>
                            <Paper elevation={0} sx={{ p: 3, bgcolor: '#f8f9fa', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
                              <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.8, color: 'text.primary' }}>
                                {displayJob.description || "No description provided."}
                              </Typography>
                            </Paper>
                          </Box>

                          <Divider sx={{ my: 3 }} />

                          <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                              <CodeIcon color="primary" sx={{ fontSize: 28 }} />
                              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                Skills Required
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                              {displayJob.skills && displayJob.skills.length > 0 ? (
                                displayJob.skills.map((skill, index) => (
                                  <Chip 
                                    key={index} 
                                    label={skill} 
                                    variant="filled"
                                    icon={<CodeIcon />}
                                    sx={{ 
                                      bgcolor: 'primary.main',
                                      color: 'white',
                                      fontWeight: 600,
                                      fontSize: '0.875rem',
                                      px: 1,
                                      '&:hover': {
                                        bgcolor: 'primary.dark'
                                      }
                                    }} 
                                  />
                                ))
                              ) : (
                                <Typography variant="body2" color="textSecondary">
                                  No skills specified
                                </Typography>
                              )}
                            </Box>
                          </Box>
                        </Box>
                      </Fade>
                    )}

                    {activeTab === 2 && (
                      <Fade in={activeTab === 2}>
                        <Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                            <ImageIcon color="primary" sx={{ fontSize: 28 }} />
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                              Job Poster
                            </Typography>
                          </Box>
                          <Paper 
                            elevation={0}
                            sx={{ 
                              display: 'flex', 
                              justifyContent: 'center', 
                              alignItems: 'center', 
                              border: '2px dashed',
                              borderColor: 'divider',
                              borderRadius: 2,
                              p: 3,
                              bgcolor: '#f8f9fa',
                              minHeight: 350,
                              overflow: 'hidden'
                            }}
                          >
                            {displayJob.posterUrl ? (
                              <img 
                                src={displayJob.posterUrl} 
                                alt="Job Poster" 
                                style={{ 
                                  maxWidth: '100%', 
                                  maxHeight: '100%',
                                  objectFit: 'contain',
                                  borderRadius: 8
                                }} 
                              />
                            ) : (
                              <Box sx={{ textAlign: 'center' }}>
                                <Box 
                                  sx={{ 
                                    bgcolor: 'primary.main', 
                                    borderRadius: 3, 
                                    p: 2, 
                                    display: 'inline-flex',
                                    mb: 2
                                  }}
                                >
                                  <ImageIcon sx={{ fontSize: 48, color: 'white' }} />
                                </Box>
                                <Typography variant="h6" color="text.secondary" fontWeight="600">
                                  No poster available
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                  The job poster hasn't been uploaded yet
                                </Typography>
                              </Box>
                            )}
                          </Paper>
                        </Box>
                      </Fade>
                    )}
                  </Box>
                </Paper>
                
                {/* Right Side - Order Tracking Style Approval Process */}
                <Paper 
                  elevation={0}
                  sx={{ 
                    flex: 1, 
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: 'divider',
                    minHeight: '580px',
                    overflow: 'hidden',
                    bgcolor: 'white'
                  }}
                >
                  <Box 
                    sx={{ 
                      p: 2.5, 
                      bgcolor: 'white',
                      borderBottom: '1px solid',
                      borderColor: 'divider'
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{ bgcolor: 'primary.main', borderRadius: 1.5, p: 1, display: 'flex' }}>
                          <AccountTreeIcon sx={{ color: 'white', fontSize: 24 }} />
                        </Box>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          Approval Tracking
                        </Typography>
                      </Box>
                      {trackingSteps.length > 0 && (
                        <Chip 
                          label={`${trackingSteps.filter(s => isStepCompleted(s.statusName)).length}/${trackingSteps.length}`}
                          size="small"
                          color="primary"
                          sx={{ fontWeight: 700 }}
                        />
                      )}
                    </Box>
                  </Box>
                  
                  <Box sx={{ p: 3, maxHeight: '500px', overflow: 'auto', bgcolor: '#fafafa' }}>
                    {trackingSteps.length === 0 ? (
                      <Box sx={{ textAlign: 'center', py: 6 }}>
                        <Box 
                          sx={{ 
                            bgcolor: 'grey.100', 
                            borderRadius: 3, 
                            p: 2, 
                            display: 'inline-flex',
                            mb: 2
                          }}
                        >
                          <AccountTreeIcon sx={{ fontSize: 48, color: 'grey.400' }} />
                        </Box>
                        <Typography variant="body1" color="text.secondary" fontWeight="600">
                          No approval steps found
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                          This job doesn't have any approval steps yet
                        </Typography>
                      </Box>
                    ) : (
                      <Box sx={{ position: 'relative', pl: 1 }}>
                        {trackingSteps.map((step, index) => {
                          const isCompleted = isStepCompleted(step.statusName);
                          const isInProgress = isStepInProgress(step.statusName);
                          const isRejected = isStepRejected(step.statusName);
                          const isLast = index === trackingSteps.length - 1;
                          
                          return (
                            <Box 
                              key={step.stepId || index} 
                              sx={{ 
                                position: 'relative', 
                                pb: isLast ? 0 : 4,
                                ml: 2
                              }}
                            >
                              {/* Vertical Line Connector */}
                              {!isLast && (
                                <Box
                                  sx={{
                                    position: 'absolute',
                                    left: '19px',
                                    top: '40px',
                                    width: '2px',
                                    height: 'calc(100% - 16px)',
                                    bgcolor: isCompleted ? 'success.main' : '#e0e0e0',
                                    zIndex: 0
                                  }}
                                />
                              )}
                              
                              {/* Step Content */}
                              <Box sx={{ display: 'flex', gap: 2, position: 'relative', zIndex: 1 }}>
                                {/* Icon Circle - Order Tracking Style */}
                                <Box
                                  sx={{
                                    flexShrink: 0,
                                    width: 40,
                                    height: 40,
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    bgcolor: isCompleted 
                                      ? 'success.main' 
                                      : isInProgress 
                                        ? 'primary.main' 
                                        : isRejected 
                                          ? 'error.main' 
                                          : 'grey.300',
                                    color: 'white',
                                    border: '3px solid',
                                    borderColor: isCompleted 
                                      ? 'success.light' 
                                      : isInProgress 
                                        ? 'primary.light' 
                                        : isRejected 
                                          ? 'error.light' 
                                          : 'grey.200',
                                    boxShadow: isCompleted || isInProgress 
                                      ? `0 0 0 4px ${isCompleted ? 'rgba(76, 175, 80, 0.1)' : 'rgba(25, 118, 210, 0.1)'}` 
                                      : 'none',
                                    transition: 'all 0.3s ease'
                                  }}
                                >
                                  {isCompleted ? (
                                    <CheckCircleIcon sx={{ fontSize: 22 }} />
                                  ) : isInProgress ? (
                                    <ScheduleIcon sx={{ fontSize: 22 }} />
                                  ) : isRejected ? (
                                    <CancelIcon sx={{ fontSize: 22 }} />
                                  ) : (
                                    <RadioButtonUncheckedIcon sx={{ fontSize: 22 }} />
                                  )}
                                </Box>
                                
                                {/* Step Details Card */}
                                <Box sx={{ flex: 1, minWidth: 0 }}>
                                  <Paper
                                    elevation={0}
                                    sx={{
                                      p: 2,
                                      borderRadius: 2,
                                      bgcolor: 'white',
                                      border: '1px solid',
                                      borderColor: isCompleted 
                                        ? 'success.light' 
                                        : isInProgress 
                                          ? 'primary.light' 
                                          : isRejected 
                                            ? 'error.light' 
                                            : 'grey.200',
                                      transition: 'all 0.3s ease',
                                      '&:hover': {
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                                        transform: 'translateY(-2px)'
                                      }
                                    }}
                                  >
                                    {/* Step Name */}
                                    <Typography
                                      variant="body1"
                                      sx={{
                                        fontWeight: 700,
                                        mb: 0.5,
                                        color: isCompleted 
                                          ? 'success.dark' 
                                          : isInProgress 
                                            ? 'primary.dark' 
                                            : isRejected 
                                              ? 'error.dark' 
                                              : 'text.primary'
                                      }}
                                    >
                                      {step.stepName}
                                    </Typography>
                                    
                                    {/* Status Badge - Amazon/Myntra Style */}
                                    <Box sx={{ mb: 1.5 }}>
                                      <Chip 
                                        label={step.statusName} 
                                        size="small" 
                                        sx={{ 
                                          fontSize: '0.7rem', 
                                          height: '22px',
                                          fontWeight: 700,
                                          bgcolor: isCompleted 
                                            ? 'success.main' 
                                            : isInProgress 
                                              ? 'primary.main' 
                                              : isRejected 
                                                ? 'error.main' 
                                                : 'grey.400',
                                          color: 'white',
                                          border: 'none'
                                        }}
                                      />
                                    </Box>
                                    
                                    {/* Approved By and Date */}
                                    {(step.approvedBy || step.approvedAt) && (
                                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                                        {step.approvedBy && (
                                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <PersonIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                                            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                                              {step.approvedBy}
                                            </Typography>
                                          </Box>
                                        )}
                                        {step.approvedAt && (
                                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <AccessTimeIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                                            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                                              {new Date(step.approvedAt).toLocaleDateString('en-US', {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                              })}
                                            </Typography>
                                          </Box>
                                        )}
                                      </Box>
                                    )}
                                    
                                    {/* Show pending message for non-completed steps */}
                                    {!isCompleted && !isRejected && !step.approvedBy && (
                                      <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic', display: 'block', mt: 1 }}>
                                        Waiting for approval...
                                      </Typography>
                                    )}
                                  </Paper>
                                </Box>
                              </Box>
                            </Box>
                          );
                        })}
                        
                        {/* Completion Message - Amazon/Myntra Style */}
                        {trackingSteps.length > 0 && trackingSteps.every(step => isStepCompleted(step.statusName)) && (
                          <Box 
                            sx={{ 
                              mt: 3, 
                              p: 2.5, 
                              bgcolor: 'success.50', 
                              borderRadius: 2,
                              border: '2px solid',
                              borderColor: 'success.light',
                              display: 'flex',
                              alignItems: 'center',
                              gap: 1.5
                            }}
                          >
                            <Box 
                              sx={{ 
                                bgcolor: 'success.main', 
                                borderRadius: '50%', 
                                p: 1, 
                                display: 'flex',
                                boxShadow: '0 4px 12px rgba(76, 175, 80, 0.3)'
                              }}
                            >
                              <CheckCircleIcon sx={{ color: 'white', fontSize: 28 }} />
                            </Box>
                            <Box>
                              <Typography variant="body2" fontWeight="700" color="success.dark">
                                All Approvals Completed!
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                This job has been approved by all required parties
                              </Typography>
                            </Box>
                          </Box>
                        )}
                      </Box>
                    )}
                  </Box>
                </Paper>
              </Box>
            </Box>
          </Fade>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default JobDetailsModal;