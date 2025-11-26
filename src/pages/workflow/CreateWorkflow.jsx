// import React, { useState, useEffect } from "react";
// import {
//   Box,
//   Button,
//   Container,
//   Collapse,
//   IconButton,
//   MenuItem,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TextField,
//   Typography,
//   Paper,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogTitle,
//   Snackbar,
//   Alert,
//   CircularProgress,
// } from "@mui/material";
// import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
// import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
// import EditIcon from "@mui/icons-material/Edit";
// import { createWorkflow, getWorkflows, getWorkflowSteps, addStepToWorkflow } from "../../services/workflow";
// import { getDepartments } from "../../services/department";
// import { getRolesByAdmin } from "../../services/employee";

// const AllWorkflows = () => {
//   const [workflows, setWorkflows] = useState([]);
//   const [departments, setDepartments] = useState([]);
//   const [roles, setRoles] = useState([]);
//   const [loadingDepartments, setLoadingDepartments] = useState(false);
//   const [loadingRoles, setLoadingRoles] = useState(false);
//   const [loadingWorkflows, setLoadingWorkflows] = useState(false);
//   const [openWorkflowModal, setOpenWorkflowModal] = useState(false);
//   const [openStepModal, setOpenStepModal] = useState(false);
//   const [selectedWorkflowIndex, setSelectedWorkflowIndex] = useState(null);
//   const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

//   const [workflowData, setWorkflowData] = useState({
//     name: "",
//     department: "",
//     description: "",
//     steps: [],
//     status: "Active",
//     createdAt: "",
//   });

//   const [stepData, setStepData] = useState({
//     stepName: "",
//     stepDescription: "",
//     roles: "",
//   });

//   // Fetch workflows and departments when component mounts
//   useEffect(() => {
//     fetchAllWorkflows();
//     fetchDepartments();
//   }, []);

//   // Fetch roles when step modal opens
//   useEffect(() => {
//     if (openStepModal) {
//       fetchRoles();
//     }
//   }, [openStepModal]);

//   // Fetch all workflows from API
//   const fetchAllWorkflows = async () => {
//     try {
//       setLoadingWorkflows(true);
//       const adminToken = localStorage.getItem("adminToken");
      
//       if (!adminToken) {
//         showSnackbar("Admin authentication required", "error");
//         return;
//       }

//       const response = await getWorkflows(adminToken);
      
//       if (response && response.workflows) {
//         // Transform API response to match our UI structure
//         const transformedWorkflows = response.workflows.map(workflow => ({
//           workflowToken: workflow.workflowToken,
//           name: workflow.workflowName,
//           description: workflow.description,
//           department: "", // This will be populated from steps data
//           departmentCode: "", // This will store the department code
//           steps: [], // We'll fetch steps separately
//           status: "Active",
//           createdAt: new Date().toLocaleDateString(), // You might want to get this from API if available
//           open: false
//         }));
        
//         setWorkflows(transformedWorkflows);
        
//         // Fetch steps for each workflow
//         transformedWorkflows.forEach(async (workflow, index) => {
//           await fetchWorkflowSteps(workflow.workflowToken, index);
//         });
//       } else {
//         console.error("Unexpected workflows response structure:", response);
//         showSnackbar("Failed to load workflows - unexpected format", "error");
//         setWorkflows([]);
//       }
//     } catch (error) {
//       console.error("Failed to fetch workflows:", error);
//       showSnackbar("Failed to load workflows", "error");
//       setWorkflows([]);
//     } finally {
//       setLoadingWorkflows(false);
//     }
//   };

//   // Fetch steps for a specific workflow
//   const fetchWorkflowSteps = async (workflowToken, index) => {
//     try {
//       const response = await getWorkflowSteps(workflowToken);
      
//       if (response && response.workflow && response.workflow.steps) {
//         // Transform steps data to match our UI structure
//         const transformedSteps = response.workflow.steps.map(step => ({
//           stepName: step.stepName,
//           stepDescription: "", // Description might not be available from API
//           roles: step.role ? step.role.roleName : "No role assigned",
//           department: step.department ? step.department.departmentName : "No department assigned"
//         }));
        
//         // Update the specific workflow with its steps
//         setWorkflows(prevWorkflows => {
//           const updatedWorkflows = [...prevWorkflows];
//           if (updatedWorkflows[index]) {
//             updatedWorkflows[index].steps = transformedSteps;
            
//             // Set department from the first step if available
//             if (transformedSteps.length > 0 && transformedSteps[0].department) {
//               updatedWorkflows[index].department = transformedSteps[0].department;
              
//               // Find and set the department code
//               const dept = departments.find(d => 
//                 d.departmentName === transformedSteps[0].department || 
//                 d.name === transformedSteps[0].department
//               );
//               if (dept) {
//                 updatedWorkflows[index].departmentCode = dept.departmentCode || dept.code || dept.id;
//               }
//             }
//           }
//           return updatedWorkflows;
//         });
//       }
//     } catch (error) {
//       console.error(`Failed to fetch steps for workflow ${workflowToken}:`, error);
//       // Don't show error to user for individual workflow step failures
//     }
//   };

//   // Fetch departments from API
//   const fetchDepartments = async () => {
//     try {
//       setLoadingDepartments(true);
//       const adminToken = localStorage.getItem("adminToken");
      
//       if (!adminToken) {
//         showSnackbar("Admin authentication required", "error");
//         return;
//       }

//       const response = await getDepartments(adminToken);
      
//       // Handle different possible response structures
//       if (response && Array.isArray(response)) {
//         setDepartments(response);
//       } else if (response && Array.isArray(response.departments)) {
//         setDepartments(response.departments);
//       } else if (response && response.data && Array.isArray(response.data)) {
//         setDepartments(response.data);
//       } else if (response && response.data && Array.isArray(response.data.departments)) {
//         setDepartments(response.data.departments);
//       } else {
//         console.error("Unexpected departments response structure:", response);
//         showSnackbar("Failed to load departments - unexpected format", "error");
//         setDepartments([]);
//       }
//     } catch (error) {
//       console.error("Failed to fetch departments:", error);
//       showSnackbar("Failed to load departments", "error");
//       setDepartments([]);
//     } finally {
//       setLoadingDepartments(false);
//     }
//   };

//   // Fetch roles from API
//   const fetchRoles = async () => {
//     try {
//       setLoadingRoles(true);
//       const adminToken = localStorage.getItem("adminToken");
      
//       if (!adminToken) {
//         showSnackbar("Admin authentication required", "error");
//         return;
//       }

//       const response = await getRolesByAdmin(adminToken);
      
//       // Handle different possible response structures
//       if (response && Array.isArray(response)) {
//         setRoles(response);
//       } else if (response && Array.isArray(response.roles)) {
//         setRoles(response.roles);
//       } else if (response && response.data && Array.isArray(response.data)) {
//         setRoles(response.data);
//       } else if (response && response.data && Array.isArray(response.data.roles)) {
//         setRoles(response.data.roles);
//       } else {
//         console.error("Unexpected roles response structure:", response);
//         showSnackbar("Failed to load roles - unexpected format", "error");
//         setRoles([]);
//       }
//     } catch (error) {
//       console.error("Failed to fetch roles:", error);
//       showSnackbar("Failed to load roles", "error");
//       setRoles([]);
//     } finally {
//       setLoadingRoles(false);
//     }
//   };

//   // Show snackbar notification
//   const showSnackbar = (message, severity = "success") => {
//     setSnackbar({ open: true, message, severity });
//   };

//   // Close snackbar
//   const handleCloseSnackbar = () => {
//     setSnackbar({ ...snackbar, open: false });
//   };

//   // --- Workflow Modal ---
//   const handleOpenWorkflow = () => {
//     setOpenWorkflowModal(true);
//     fetchDepartments();
//   };

//   const handleCloseWorkflow = () => {
//     setOpenWorkflowModal(false);
//     setWorkflowData({
//       name: "",
//       department: "",
//       description: "",
//       steps: [],
//       status: "Active",
//       createdAt: "",
//     });
//   };

//   const handleCreateWorkflow = async () => {
//     try {
//       const adminToken = localStorage.getItem("adminToken");
      
//       if (!adminToken) {
//         showSnackbar("Admin authentication required", "error");
//         return;
//       }

//       const result = await createWorkflow({
//         adminToken,
//         workflowName: workflowData.name,
//         description: workflowData.description,
//         departmentCode: workflowData.department
//       });

//       if (result) {
//         // Refresh the workflows list
//         fetchAllWorkflows();
//         showSnackbar("Workflow created successfully!");
//         handleCloseWorkflow();
//       }
//     } catch (error) {
//       console.error("Failed to create workflow:", error);
//       showSnackbar(error.message || "Failed to create workflow", "error");
//     }
//   };

//   // --- Step Modal ---
//   const handleOpenStepModal = (index) => {
//     setSelectedWorkflowIndex(index);
//     setOpenStepModal(true);
//   };

//   const handleCloseStepModal = () => {
//     setOpenStepModal(false);
//     setStepData({
//       stepName: "",
//       stepDescription: "",
//       roles: "",
//     });
//   };

//   const handleAddStep = async () => {
//     try {
//       const adminToken = localStorage.getItem("adminToken");
      
//       if (!adminToken) {
//         showSnackbar("Admin authentication required", "error");
//         return;
//       }

//       const selectedWorkflow = workflows[selectedWorkflowIndex];
      
//       // Use the department code from the workflow, not the department name
//       const result = await addStepToWorkflow({
//         workflowToken: selectedWorkflow.workflowToken,
//         roleCode: stepData.roles,
//         stepName: stepData.stepName,
//         departmentCode: selectedWorkflow.departmentCode // Use departmentCode, not department name
//       });

//       if (result) {
//         // Refresh the workflows to get updated steps
//         fetchAllWorkflows();
//         showSnackbar("Step added successfully!");
//         handleCloseStepModal();
//       }
//     } catch (error) {
//       console.error("Failed to add step:", error);
//       showSnackbar(error.message || "Failed to add step", "error");
//     }
//   };

//   // --- Toggle Collapse ---
//   const handleToggleCollapse = (index) => {
//     const updated = [...workflows];
//     updated[index].open = !updated[index].open;
//     setWorkflows(updated);
//   };

//   return (
//     <Container maxWidth="lg" sx={{ mt: 4 }}>
//       {/* Header Section */}
//       <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
//         <TextField
//           placeholder="Search workflow..."
//           size="small"
//           sx={{ width: "250px" }}
//         />

//         <Box display="flex" gap={2}>
//           <TextField select size="small" label="Filter" sx={{ width: 150 }}>
//             <MenuItem value="active">Active</MenuItem>
//             <MenuItem value="inactive">Inactive</MenuItem>
//           </TextField>

//           <Button variant="contained" onClick={handleOpenWorkflow}>
//             Create Workflow
//           </Button>
//         </Box>
//       </Box>

//       {/* Loading indicator when fetching workflows */}
//       {loadingWorkflows && (
//         <Box display="flex" justifyContent="center" my={2}>
//           <CircularProgress />
//         </Box>
//       )}

//       {/* Table */}
//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell />
//               <TableCell>Workflow Name</TableCell>
//               <TableCell>Department</TableCell>
//               <TableCell>Steps Count</TableCell>
//               <TableCell>Status</TableCell>
//               <TableCell>Created Date</TableCell>
//               <TableCell align="center">Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {workflows.length === 0 && !loadingWorkflows ? (
//               <TableRow>
//                 <TableCell colSpan={7} align="center">
//                   No workflows found
//                 </TableCell>
//               </TableRow>
//             ) : (
//               workflows.map((wf, index) => (
//                 <React.Fragment key={index}>
//                   <TableRow>
//                     <TableCell>
//                       <IconButton
//                         size="small"
//                         onClick={() => handleToggleCollapse(index)}
//                       >
//                         {wf.open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
//                       </IconButton>
//                     </TableCell>
//                     <TableCell>{wf.name}</TableCell>
//                     <TableCell>{wf.department}</TableCell>
//                     <TableCell>{wf.steps.length}</TableCell>
//                     <TableCell>{wf.status}</TableCell>
//                     <TableCell>{wf.createdAt}</TableCell>
//                     <TableCell align="center">
//                       <IconButton>
//                         <EditIcon />
//                       </IconButton>
//                       <Button
//                         size="small"
//                         variant="outlined"
//                         sx={{ ml: 1 }}
//                         onClick={() => handleOpenStepModal(index)}
//                       >
//                         Add Step
//                       </Button>
//                     </TableCell>
//                   </TableRow>

//                   {/* Collapsible Row */}
//                   <TableRow>
//                     <TableCell colSpan={7} sx={{ p: 0 }}>
//                       <Collapse in={wf.open} timeout="auto" unmountOnExit>
//                         <Box margin={2}>
//                           <Typography variant="subtitle1" gutterBottom>
//                             Steps
//                           </Typography>
//                           {wf.steps.length === 0 ? (
//                             <Typography>No steps added yet.</Typography>
//                           ) : (
//                             <Table size="small">
//                               <TableHead>
//                                 <TableRow>
//                                   <TableCell>Step Name</TableCell>
//                                   <TableCell>Description</TableCell>
//                                   <TableCell>Roles</TableCell>
//                                   <TableCell>Department</TableCell>
//                                 </TableRow>
//                               </TableHead>
//                               <TableBody>
//                                 {wf.steps.map((step, sIndex) => (
//                                   <TableRow key={sIndex}>
//                                     <TableCell>{step.stepName}</TableCell>
//                                     <TableCell>{step.stepDescription}</TableCell>
//                                     <TableCell>{step.roles}</TableCell>
//                                     <TableCell>{step.department}</TableCell>
//                                   </TableRow>
//                                 ))}
//                               </TableBody>
//                             </Table>
//                           )}
//                         </Box>
//                       </Collapse>
//                     </TableCell>
//                   </TableRow>
//                 </React.Fragment>
//               ))
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* Create Workflow Modal */}
//       <Dialog open={openWorkflowModal} onClose={handleCloseWorkflow} maxWidth="sm" fullWidth>
//         <DialogTitle>Create Workflow</DialogTitle>
//         <DialogContent>
//           <TextField
//             label="Workflow Name"
//             fullWidth
//             margin="normal"
//             value={workflowData.name}
//             onChange={(e) =>
//               setWorkflowData({ ...workflowData, name: e.target.value })
//             }
//           />
//           <TextField
//             label="Description"
//             fullWidth
//             margin="normal"
//             multiline
//             rows={3}
//             value={workflowData.description}
//             onChange={(e) =>
//               setWorkflowData({ ...workflowData, description: e.target.value })
//             }
//           />
//           <TextField
//             select
//             label="Department"
//             fullWidth
//             margin="normal"
//             value={workflowData.department}
//             onChange={(e) =>
//               setWorkflowData({ ...workflowData, department: e.target.value })
//             }
//             disabled={loadingDepartments}
//           >
//             {loadingDepartments ? (
//               <MenuItem value="">
//                 <Box display="flex" alignItems="center">
//                   <CircularProgress size={20} sx={{ mr: 1 }} />
//                   Loading departments...
//                 </Box>
//               </MenuItem>
//             ) : departments.length === 0 ? (
//               <MenuItem value="">
//                 No departments available
//               </MenuItem>
//             ) : (
//               departments.map((dept) => (
//                 <MenuItem 
//                   key={dept.departmentCode || dept.code || dept.id} 
//                   value={dept.departmentCode || dept.code || dept.id}
//                 >
//                   {dept.departmentName || dept.name || dept.departmentName}
//                 </MenuItem>
//               ))
//             )}
//           </TextField>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleCloseWorkflow}>Cancel</Button>
//           <Button variant="contained" onClick={handleCreateWorkflow}>
//             Create Workflow
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Add Step Modal */}
//       <Dialog open={openStepModal} onClose={handleCloseStepModal} maxWidth="sm" fullWidth>
//         <DialogTitle>Add Step</DialogTitle>
//         <DialogContent>
//           <TextField
//             label="Step Name"
//             fullWidth
//             margin="normal"
//             value={stepData.stepName}
//             onChange={(e) =>
//               setStepData({ ...stepData, stepName: e.target.value })
//             }
//           />
//           <TextField
//             label="Step Description"
//             fullWidth
//             margin="normal"
//             multiline
//             rows={3}
//             value={stepData.stepDescription}
//             onChange={(e) =>
//               setStepData({ ...stepData, stepDescription: e.target.value })
//             }
//           />
//           <TextField
//             select
//             label="Assign Roles"
//             fullWidth
//             margin="normal"
//             value={stepData.roles}
//             onChange={(e) =>
//               setStepData({ ...stepData, roles: e.target.value })
//             }
//             disabled={loadingRoles}
//           >
//             {loadingRoles ? (
//               <MenuItem value="">
//                 <Box display="flex" alignItems="center">
//                   <CircularProgress size={20} sx={{ mr: 1 }} />
//                   Loading roles...
//                 </Box>
//               </MenuItem>
//             ) : roles.length === 0 ? (
//               <MenuItem value="">
//                 No roles available
//               </MenuItem>
//             ) : (
//               roles.map((role) => (
//                 <MenuItem 
//                   key={role.roleCode || role.code || role.id} 
//                   value={role.roleCode || role.code || role.id}
//                 >
//                   {role.roleName || role.name || role.roleName}
//                 </MenuItem>
//               ))
//             )}
//           </TextField>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleCloseStepModal}>Cancel</Button>
//           <Button variant="contained" onClick={handleAddStep}>
//             Add Step
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar for notifications */}
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={6000}
//         onClose={handleCloseSnackbar}
//         anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
//       >
//         <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: "100%" }}>
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Container>
//   );
// };

// export default AllWorkflows;



import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Container,
  Collapse,
  IconButton,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Paper,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Snackbar,
  Alert,
  CircularProgress,
  Chip,
  Tooltip,
  Menu,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { 
  createWorkflow, 
  getWorkflows, 
  getWorkflowSteps, 
  addStepToWorkflow, 
  updateWorkflowStep,
  deleteWorkflowStep,
  insertWorkflowStep  // Import the new function
} from "../../services/workflow";
import { getDepartments } from "../../services/department";
import { getRolesByAdmin } from "../../services/employee";

const AllWorkflows = () => {
  const [workflows, setWorkflows] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loadingDepartments, setLoadingDepartments] = useState(false);
  const [loadingRoles, setLoadingRoles] = useState(false);
  const [loadingWorkflows, setLoadingWorkflows] = useState(false);
  const [openWorkflowModal, setOpenWorkflowModal] = useState(false);
  const [openStepModal, setOpenStepModal] = useState(false);
  const [openEditWorkflowModal, setOpenEditWorkflowModal] = useState(false);
  const [openEditStepModal, setOpenEditStepModal] = useState(false);
  const [selectedWorkflowIndex, setSelectedWorkflowIndex] = useState(null);
  const [selectedStepIndex, setSelectedStepIndex] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const [dragIndex, setDragIndex] = useState(null);
  const [insertPosition, setInsertPosition] = useState(null);
  const [insertMenuAnchor, setInsertMenuAnchor] = useState(null);
  const [selectedStepForInsert, setSelectedStepForInsert] = useState(null);
  const [updatingStep, setUpdatingStep] = useState(false);
  const [deletingStep, setDeletingStep] = useState(false);
  const [insertingStep, setInsertingStep] = useState(false);

  const [workflowData, setWorkflowData] = useState({
    name: "",
    department: "",
    description: "",
    steps: [],
    status: "Active",
    createdAt: "",
  });

  const [stepData, setStepData] = useState({
    stepName: "",
    stepDescription: "",
    roles: "",
  });

  // Fetch workflows and departments when component mounts
  useEffect(() => {
    fetchAllWorkflows();
    fetchDepartments();
  }, []);

  // Fetch roles when step modal opens
  useEffect(() => {
    if (openStepModal || openEditStepModal) {
      fetchRoles();
    }
  }, [openStepModal, openEditStepModal]);

  // Fetch all workflows from API
  const fetchAllWorkflows = async () => {
    try {
      setLoadingWorkflows(true);
      const adminToken = localStorage.getItem("adminToken");
      
      if (!adminToken) {
        showSnackbar("Admin authentication required", "error");
        return;
      }

      const response = await getWorkflows(adminToken);
      
      if (response && response.workflows) {
        // Transform API response to match our UI structure
        const transformedWorkflows = response.workflows.map(workflow => ({
          workflowToken: workflow.workflowToken,
          name: workflow.workflowName,
          description: workflow.description,
          department: "", // This will be populated from steps data
          departmentCode: "", // This will store the department code
          steps: [], // We'll fetch steps separately
          status: "Active",
          createdAt: new Date().toLocaleDateString(), // You might want to get this from API if available
          open: false
        }));
        
        setWorkflows(transformedWorkflows);
        
        // Fetch steps for each workflow
        transformedWorkflows.forEach(async (workflow, index) => {
          await fetchWorkflowSteps(workflow.workflowToken, index);
        });
      } else {
        console.error("Unexpected workflows response structure:", response);
        showSnackbar("Failed to load workflows - unexpected format", "error");
        setWorkflows([]);
      }
    } catch (error) {
      console.error("Failed to fetch workflows:", error);
      showSnackbar("Failed to load workflows", "error");
      setWorkflows([]);
    } finally {
      setLoadingWorkflows(false);
    }
  };

  // Fetch steps for a specific workflow
  const fetchWorkflowSteps = async (workflowToken, index) => {
    try {
      const response = await getWorkflowSteps(workflowToken);
      
      if (response && response.workflow && response.workflow.steps) {
        // Transform steps data to match our UI structure
        const transformedSteps = response.workflow.steps.map(step => ({
          stepToken: step.stepToken,
          workflowStepCode: step.workflowStepCode,
          stepName: step.stepName,
          stepDescription: step.description || "", 
          roles: step.role ? step.role.roleName : "No role assigned",
          roleCode: step.role ? step.role.roleCode : "",
          department: step.department ? step.department.departmentName : "No department assigned",
          departmentCode: step.department ? step.department.departmentCode : "",
          order: step.order || response.workflow.steps.indexOf(step) + 1
        }));
        
        // Update the specific workflow with its steps
        setWorkflows(prevWorkflows => {
          const updatedWorkflows = [...prevWorkflows];
          if (updatedWorkflows[index]) {
            updatedWorkflows[index].steps = transformedSteps;
            
            // Set department from the first step if available
            if (transformedSteps.length > 0 && transformedSteps[0].department) {
              updatedWorkflows[index].department = transformedSteps[0].department;
              
              // Find and set the department code
              const dept = departments.find(d => 
                d.departmentName === transformedSteps[0].department || 
                d.name === transformedSteps[0].department
              );
              if (dept) {
                updatedWorkflows[index].departmentCode = dept.departmentCode || dept.code || dept.id;
              }
            }
          }
          return updatedWorkflows;
        });
      }
    } catch (error) {
      console.error(`Failed to fetch steps for workflow ${workflowToken}:`, error);
      // Don't show error to user for individual workflow step failures
    }
  };

  // Fetch departments from API
  const fetchDepartments = async () => {
    try {
      setLoadingDepartments(true);
      const adminToken = localStorage.getItem("adminToken");
      
      if (!adminToken) {
        showSnackbar("Admin authentication required", "error");
        return;
      }

      const response = await getDepartments(adminToken);
      
      // Handle different possible response structures
      if (response && Array.isArray(response)) {
        setDepartments(response);
      } else if (response && Array.isArray(response.departments)) {
        setDepartments(response.departments);
      } else if (response && response.data && Array.isArray(response.data)) {
        setDepartments(response.data);
      } else if (response && response.data && Array.isArray(response.data.departments)) {
        setDepartments(response.data.departments);
      } else {
        console.error("Unexpected departments response structure:", response);
        showSnackbar("Failed to load departments - unexpected format", "error");
        setDepartments([]);
      }
    } catch (error) {
      console.error("Failed to fetch departments:", error);
      showSnackbar("Failed to load departments", "error");
      setDepartments([]);
    } finally {
      setLoadingDepartments(false);
    }
  };

  // Fetch roles from API
  const fetchRoles = async () => {
    try {
      setLoadingRoles(true);
      const adminToken = localStorage.getItem("adminToken");
      
      if (!adminToken) {
        showSnackbar("Admin authentication required", "error");
        return;
      }

      const response = await getRolesByAdmin(adminToken);
      
      // Handle different possible response structures
      if (response && Array.isArray(response)) {
        setRoles(response);
      } else if (response && Array.isArray(response.roles)) {
        setRoles(response.roles);
      } else if (response && response.data && Array.isArray(response.data)) {
        setRoles(response.data);
      } else if (response && response.data && Array.isArray(response.data.roles)) {
        setRoles(response.data.roles);
      } else {
        console.error("Unexpected roles response structure:", response);
        showSnackbar("Failed to load roles - unexpected format", "error");
        setRoles([]);
      }
    } catch (error) {
      console.error("Failed to fetch roles:", error);
      showSnackbar("Failed to load roles", "error");
      setRoles([]);
    } finally {
      setLoadingRoles(false);
    }
  };

  // Show snackbar notification
  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  // Close snackbar
  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // --- Workflow Modal ---
  const handleOpenWorkflow = () => {
    setOpenWorkflowModal(true);
    fetchDepartments();
  };

  const handleCloseWorkflow = () => {
    setOpenWorkflowModal(false);
    setWorkflowData({
      name: "",
      department: "",
      description: "",
      steps: [],
      status: "Active",
      createdAt: "",
    });
  };

  const handleCreateWorkflow = async () => {
    try {
      const adminToken = localStorage.getItem("adminToken");
      
      if (!adminToken) {
        showSnackbar("Admin authentication required", "error");
        return;
      }

      const result = await createWorkflow({
        adminToken,
        workflowName: workflowData.name,
        description: workflowData.description,
        departmentCode: workflowData.department
      });

      if (result) {
        // Refresh the workflows list
        fetchAllWorkflows();
        showSnackbar("Workflow created successfully!");
        handleCloseWorkflow();
      }
    } catch (error) {
      console.error("Failed to create workflow:", error);
      showSnackbar(error.message || "Failed to create workflow", "error");
    }
  };

  // --- Edit Workflow Modal ---
  const handleOpenEditWorkflow = (index) => {
    setSelectedWorkflowIndex(index);
    const workflow = workflows[index];
    setWorkflowData({
      name: workflow.name,
      department: workflow.departmentCode,
      description: workflow.description,
      steps: workflow.steps,
      status: workflow.status,
      createdAt: workflow.createdAt,
    });
    setOpenEditWorkflowModal(true);
  };

  const handleCloseEditWorkflow = () => {
    setOpenEditWorkflowModal(false);
    setWorkflowData({
      name: "",
      department: "",
      description: "",
      steps: [],
      status: "Active",
      createdAt: "",
    });
  };

  const handleUpdateWorkflow = () => {
    // UI-only implementation - will be connected to API later
    showSnackbar("Workflow updated successfully!");
    handleCloseEditWorkflow();
  };

  // --- Delete Workflow ---
  const handleDeleteWorkflow = (index) => {
    // UI-only implementation - will be connected to API later
    showSnackbar("Workflow deleted successfully!");
  };

  // --- Step Modal ---
  const handleOpenStepModal = (index, position = null) => {
    setSelectedWorkflowIndex(index);
    setInsertPosition(position);
    setOpenStepModal(true);
    setInsertMenuAnchor(null);
  };

  const handleCloseStepModal = () => {
    setOpenStepModal(false);
    setInsertPosition(null);
    setStepData({
      stepName: "",
      stepDescription: "",
      roles: "",
    });
  };

  // --- Insert Menu ---
  const handleOpenInsertMenu = (event, workflowIndex, stepIndex) => {
    setInsertMenuAnchor(event.currentTarget);
    setSelectedWorkflowIndex(workflowIndex);
    setSelectedStepForInsert(stepIndex);
  };

  const handleCloseInsertMenu = () => {
    setInsertMenuAnchor(null);
    setSelectedStepForInsert(null);
  };

  const handleInsertAbove = () => {
    handleOpenStepModal(selectedWorkflowIndex, selectedStepForInsert);
    handleCloseInsertMenu();
  };

  const handleInsertBelow = () => {
    handleOpenStepModal(selectedWorkflowIndex, selectedStepForInsert + 1);
    handleCloseInsertMenu();
  };

  const handleAddStep = async () => {
    try {
      const adminToken = localStorage.getItem("adminToken");
      
      if (!adminToken) {
        showSnackbar("Admin authentication required", "error");
        return;
      }

      const selectedWorkflow = workflows[selectedWorkflowIndex];
      
      // Use the department code from the workflow, not the department name
      const result = await addStepToWorkflow({
        workflowToken: selectedWorkflow.workflowToken,
        roleCode: stepData.roles,
        stepName: stepData.stepName,
        departmentCode: selectedWorkflow.departmentCode // Use departmentCode, not department name
      });

      if (result) {
        // If we're inserting at a specific position, update the UI order
        if (insertPosition !== null) {
          const updatedWorkflows = [...workflows];
          const workflow = updatedWorkflows[selectedWorkflowIndex];
          
          // Create a new step object with the response data
          const newStep = {
            stepToken: result.stepToken || `temp-${Date.now()}`,
            stepName: stepData.stepName,
            stepDescription: stepData.stepDescription,
            roles: roles.find(r => (r.roleCode || r.code || r.id) === stepData.roles)?.roleName || stepData.roles,
            roleCode: stepData.roles,
            department: workflow.department,
            order: insertPosition + 1
          };
          
          // Insert the new step at the specified position
          workflow.steps.splice(insertPosition, 0, newStep);
          
          // Update the order of all steps
          workflow.steps.forEach((step, index) => {
            step.order = index + 1;
          });
          
          setWorkflows(updatedWorkflows);
        } else {
          // Refresh the workflows to get updated steps
          fetchAllWorkflows();
        }
        
        showSnackbar("Step added successfully!");
        handleCloseStepModal();
      }
    } catch (error) {
      console.error("Failed to add step:", error);
      showSnackbar(error.message || "Failed to add step", "error");
    }
  };

  // --- Insert Step at Specific Position ---
  const handleInsertStep = async () => {
    try {
      setInsertingStep(true);
      
      const selectedWorkflow = workflows[selectedWorkflowIndex];
      
      // Call the insertWorkflowStep API
      const result = await insertWorkflowStep({
        workflowToken: selectedWorkflow.workflowToken,
        roleCode: stepData.roles,
        stepName: stepData.stepName,
        departmentCode: selectedWorkflow.departmentCode,
        insertAt: insertPosition + 1 // API expects 1-based index
      });

      if (result) {
        // Update the UI with the new step
        const updatedWorkflows = [...workflows];
        const workflow = updatedWorkflows[selectedWorkflowIndex];
        
        // Create a new step object with the response data
        const newStep = {
          workflowStepCode: result.workflowStepCode,
          stepName: stepData.stepName,
          stepDescription: stepData.stepDescription,
          roles: roles.find(r => (r.roleCode || r.code || r.id) === stepData.roles)?.roleName || stepData.roles,
          roleCode: stepData.roles,
          department: workflow.department,
          order: result.stepOrder
        };
        
        // Insert the new step at the specified position
        workflow.steps.splice(insertPosition, 0, newStep);
        
        // Update the order of all steps
        workflow.steps.forEach((step, index) => {
          step.order = index + 1;
        });
        
        setWorkflows(updatedWorkflows);
        showSnackbar("Step inserted successfully!");
        handleCloseStepModal();
      }
    } catch (error) {
      console.error("Failed to insert step:", error);
      showSnackbar(error.message || "Failed to insert step", "error");
    } finally {
      setInsertingStep(false);
    }
  };

  // --- Edit Step Modal ---
  const handleOpenEditStepModal = (workflowIndex, stepIndex) => {
    setSelectedWorkflowIndex(workflowIndex);
    setSelectedStepIndex(stepIndex);
    const step = workflows[workflowIndex].steps[stepIndex];
    setStepData({
      stepName: step.stepName,
      stepDescription: step.stepDescription,
      roles: step.roleCode,
    });
    setOpenEditStepModal(true);
  };

  const handleCloseEditStepModal = () => {
    setOpenEditStepModal(false);
    setStepData({
      stepName: "",
      stepDescription: "",
      roles: "",
    });
  };

  const handleUpdateStep = async () => {
    try {
      setUpdatingStep(true);
      
      const selectedWorkflow = workflows[selectedWorkflowIndex];
      const selectedStep = selectedWorkflow.steps[selectedStepIndex];
      
      // Call the updateWorkflowStep API
      const result = await updateWorkflowStep({
        workflowToken: selectedWorkflow.workflowToken,
        workflowStepCode: selectedStep.workflowStepCode,
        stepName: stepData.stepName,
        roleCode: stepData.roles,
        departmentCode: selectedWorkflow.departmentCode
      });

      if (result) {
        // Update the UI with the new data
        const updatedWorkflows = [...workflows];
        const stepToUpdate = updatedWorkflows[selectedWorkflowIndex].steps[selectedStepIndex];
        
        stepToUpdate.stepName = stepData.stepName;
        stepToUpdate.stepDescription = stepData.stepDescription;
        
        // Update role information
        const updatedRole = roles.find(r => (r.roleCode || r.code || r.id) === stepData.roles);
        if (updatedRole) {
          stepToUpdate.roles = updatedRole.roleName || updatedRole.name;
          stepToUpdate.roleCode = updatedRole.roleCode || updatedRole.code || updatedRole.id;
        }
        
        setWorkflows(updatedWorkflows);
        showSnackbar("Step updated successfully!");
        handleCloseEditStepModal();
      }
    } catch (error) {
      console.error("Failed to update step:", error);
      showSnackbar(error.message || "Failed to update step", "error");
    } finally {
      setUpdatingStep(false);
    }
  };

  // --- Delete Step ---
  const handleDeleteStep = async (workflowIndex, stepIndex) => {
    try {
      setDeletingStep(true);
      
      const selectedWorkflow = workflows[workflowIndex];
      const selectedStep = selectedWorkflow.steps[stepIndex];
      
      // Call the deleteWorkflowStep API
      const result = await deleteWorkflowStep({
        workflowToken: selectedWorkflow.workflowToken,
        workflowStepCode: selectedStep.workflowStepCode
      });

      if (result) {
        // Remove the step from the UI
        const updatedWorkflows = [...workflows];
        updatedWorkflows[workflowIndex].steps.splice(stepIndex, 1);
        
        // Update the order of remaining steps
        updatedWorkflows[workflowIndex].steps.forEach((step, index) => {
          step.order = index + 1;
        });
        
        setWorkflows(updatedWorkflows);
        showSnackbar("Step deleted successfully!");
      }
    } catch (error) {
      console.error("Failed to delete step:", error);
      showSnackbar(error.message || "Failed to delete step", "error");
    } finally {
      setDeletingStep(false);
    }
  };

  // --- Toggle Collapse ---
  const handleToggleCollapse = (index) => {
    const updated = [...workflows];
    updated[index].open = !updated[index].open;
    setWorkflows(updated);
  };

  // --- Drag and Drop for Steps ---
  const handleDragStart = (e, workflowIndex, stepIndex) => {
    setDragIndex(stepIndex);
    e.dataTransfer.setData("text/plain", `${workflowIndex}-${stepIndex}`);
  };

  const handleDragOver = (e, workflowIndex, stepIndex) => {
    e.preventDefault();
  };

  const handleDrop = (e, workflowIndex, stepIndex) => {
    e.preventDefault();
    const data = e.dataTransfer.getData("text/plain");
    const [sourceWorkflowIndex, sourceStepIndex] = data.split("-").map(Number);
    
    if (sourceWorkflowIndex === workflowIndex && sourceStepIndex !== stepIndex) {
      // Reorder steps within the same workflow
      const updatedWorkflows = [...workflows];
      const workflow = updatedWorkflows[workflowIndex];
      const steps = [...workflow.steps];
      const [movedStep] = steps.splice(sourceStepIndex, 1);
      steps.splice(stepIndex, 0, movedStep);
      
      // Update order property for all steps
      steps.forEach((step, index) => {
        step.order = index + 1;
      });
      
      workflow.steps = steps;
      setWorkflows(updatedWorkflows);
      
      showSnackbar("Step order updated successfully!");
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      {/* Header Section */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <TextField
          placeholder="Search workflow..."
          size="small"
          sx={{ width: "250px" }}
        />

        <Box display="flex" gap={2}>
          <TextField select size="small" label="Filter" sx={{ width: 150 }}>
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
          </TextField>

          <Button variant="contained" onClick={handleOpenWorkflow}>
            Create Workflow
          </Button>
        </Box>
      </Box>

      {/* Loading indicator when fetching workflows */}
      {loadingWorkflows && (
        <Box display="flex" justifyContent="center" my={2}>
          <CircularProgress />
        </Box>
      )}

      {/* Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ bgcolor: 'primary.main' }}>
            <TableRow>
              <TableCell sx={{ color: 'white' }} />
              <TableCell sx={{ color: 'white' }}>Workflow Name</TableCell>
              <TableCell sx={{ color: 'white' }}>Description</TableCell>
              <TableCell sx={{ color: 'white' }}>Steps Count</TableCell>
              <TableCell sx={{ color: 'white' }}>Status</TableCell>
              <TableCell sx={{ color: 'white' }}>Created Date</TableCell>
              <TableCell align="center" sx={{ color: 'white' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {workflows.length === 0 && !loadingWorkflows ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No workflows found
                </TableCell>
              </TableRow>
            ) : (
              workflows.map((wf, index) => (
                <React.Fragment key={index}>
                  <TableRow>
                    <TableCell>
                      <IconButton
                        size="small"
                        onClick={() => handleToggleCollapse(index)}
                      >
                        {wf.open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                      </IconButton>
                    </TableCell>
                    <TableCell>{wf.name}</TableCell>
                    <TableCell>{wf.description}</TableCell>
                    <TableCell>{wf.steps.length}</TableCell>
                    <TableCell>
                      <Chip 
                        label={wf.status} 
                        color={wf.status === "Active" ? "success" : "default"} 
                        size="small" 
                      />
                    </TableCell>
                    <TableCell>{wf.createdAt}</TableCell>
                    <TableCell align="center">
                      <Tooltip title="Edit Workflow">
                        <IconButton onClick={() => handleOpenEditWorkflow(index)}>
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete Workflow">
                        <IconButton onClick={() => handleDeleteWorkflow(index)}>
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                      <Button
                        size="small"
                        variant="outlined"
                        sx={{ ml: 1 }}
                        onClick={() => handleOpenStepModal(index)}
                        startIcon={<AddIcon />}
                      >
                        Add Step
                      </Button>
                    </TableCell>
                  </TableRow>

                  {/* Collapsible Row */}
                  <TableRow>
                    <TableCell colSpan={7} sx={{ p: 0 }}>
                      <Collapse in={wf.open} timeout="auto" unmountOnExit>
                        <Box margin={2}>
                          <Typography variant="subtitle1" gutterBottom>
                            Steps
                          </Typography>
                          {wf.steps.length === 0 ? (
                            <Box textAlign="center" py={2}>
                              <Typography variant="body2" color="textSecondary" gutterBottom>
                                No steps added yet.
                              </Typography>
                              <Button
                                size="small"
                                variant="outlined"
                                onClick={() => handleOpenStepModal(index, 0)}
                                startIcon={<AddIcon />}
                              >
                                Add First Step
                              </Button>
                            </Box>
                          ) : (
                            <Table size="small">
                              <TableHead>
                                <TableRow>
                                  <TableCell width="5%">Order</TableCell>
                                  <TableCell>Step Name</TableCell>
                                  <TableCell>Role Name</TableCell>
                                  <TableCell>Role Code</TableCell>
                                  <TableCell>Department</TableCell>
                                  <TableCell align="center">Actions</TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {wf.steps.map((step, sIndex) => (
                                  <TableRow 
                                    key={sIndex}
                                    draggable
                                    onDragStart={(e) => handleDragStart(e, index, sIndex)}
                                    onDragOver={(e) => handleDragOver(e, index, sIndex)}
                                    onDrop={(e) => handleDrop(e, index, sIndex)}
                                    sx={{ 
                                      cursor: 'move',
                                      backgroundColor: dragIndex === sIndex ? 'action.hover' : 'inherit'
                                    }}
                                  >
                                    <TableCell>
                                      <Box display="flex" alignItems="center">
                                        <DragIndicatorIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                                        {step.order}
                                      </Box>
                                    </TableCell>
                                    <TableCell>{step.stepName}</TableCell>
                                    <TableCell>{step.roles}</TableCell>
                                    <TableCell>{step.roleCode}</TableCell>
                                    <TableCell>{step.department}</TableCell>
                                    <TableCell align="center">
                                      <Tooltip title="Edit Step">
                                        <IconButton 
                                          size="small" 
                                          onClick={() => handleOpenEditStepModal(index, sIndex)}
                                        >
                                          <EditIcon fontSize="small" />
                                        </IconButton>
                                      </Tooltip>
                                      <Tooltip title="Delete Step">
                                        <IconButton 
                                          size="small" 
                                          onClick={() => handleDeleteStep(index, sIndex)}
                                          disabled={deletingStep}
                                        >
                                          {deletingStep ? <CircularProgress size={16} /> : <DeleteIcon fontSize="small" />}
                                        </IconButton>
                                      </Tooltip>
                                      <Tooltip title="Insert Step">
                                        <IconButton 
                                          size="small" 
                                          onClick={(e) => handleOpenInsertMenu(e, index, sIndex)}
                                        >
                                          <MoreVertIcon fontSize="small" />
                                        </IconButton>
                                      </Tooltip>
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          )}
                        </Box>
                      </Collapse>
                    </TableCell>
                  </TableRow>
                </React.Fragment>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Create Workflow Modal */}
      <Dialog open={openWorkflowModal} onClose={handleCloseWorkflow} maxWidth="sm" fullWidth>
        <DialogTitle>Create Workflow</DialogTitle>
        <DialogContent>
          <TextField
            label="Workflow Name"
            fullWidth
            margin="normal"
            value={workflowData.name}
            onChange={(e) =>
              setWorkflowData({ ...workflowData, name: e.target.value })
            }
          />
          <TextField
            label="Description"
            fullWidth
            margin="normal"
            multiline
            rows={3}
            value={workflowData.description}
            onChange={(e) =>
              setWorkflowData({ ...workflowData, description: e.target.value })
            }
          />
          <TextField
            select
            label="Department"
            fullWidth
            margin="normal"
            value={workflowData.department}
            onChange={(e) =>
              setWorkflowData({ ...workflowData, department: e.target.value })
            }
            disabled={loadingDepartments}
          >
            {loadingDepartments ? (
              <MenuItem value="">
                <Box display="flex" alignItems="center">
                  <CircularProgress size={20} sx={{ mr: 1 }} />
                  Loading departments...
                </Box>
              </MenuItem>
            ) : departments.length === 0 ? (
              <MenuItem value="">
                No departments available
              </MenuItem>
            ) : (
              departments.map((dept) => (
                <MenuItem 
                  key={dept.departmentCode || dept.code || dept.id} 
                  value={dept.departmentCode || dept.code || dept.id}
                >
                  {dept.departmentName || dept.name || dept.departmentName}
                </MenuItem>
              ))
            )}
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseWorkflow}>Cancel</Button>
          <Button variant="contained" onClick={handleCreateWorkflow}>
            Create Workflow
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Workflow Modal */}
      <Dialog open={openEditWorkflowModal} onClose={handleCloseEditWorkflow} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Workflow</DialogTitle>
        <DialogContent>
          <TextField
            label="Workflow Name"
            fullWidth
            margin="normal"
            value={workflowData.name}
            onChange={(e) =>
              setWorkflowData({ ...workflowData, name: e.target.value })
            }
          />
          <TextField
            label="Description"
            fullWidth
            margin="normal"
            multiline
            rows={3}
            value={workflowData.description}
            onChange={(e) =>
              setWorkflowData({ ...workflowData, description: e.target.value })
            }
          />
          <TextField
            select
            label="Department"
            fullWidth
            margin="normal"
            value={workflowData.department}
            onChange={(e) =>
              setWorkflowData({ ...workflowData, department: e.target.value })
            }
            disabled={loadingDepartments}
          >
            {loadingDepartments ? (
              <MenuItem value="">
                <Box display="flex" alignItems="center">
                  <CircularProgress size={20} sx={{ mr: 1 }} />
                  Loading departments...
                </Box>
              </MenuItem>
            ) : departments.length === 0 ? (
              <MenuItem value="">
                No departments available
              </MenuItem>
            ) : (
              departments.map((dept) => (
                <MenuItem 
                  key={dept.departmentCode || dept.code || dept.id} 
                  value={dept.departmentCode || dept.code || dept.id}
                  selected={dept.departmentCode === workflowData.department || dept.code === workflowData.department || dept.id === workflowData.department}
                >
                  {dept.departmentName || dept.name || dept.departmentName}
                </MenuItem>
              ))
            )}
          </TextField>
          <TextField
            select
            label="Status"
            fullWidth
            margin="normal"
            value={workflowData.status}
            onChange={(e) =>
              setWorkflowData({ ...workflowData, status: e.target.value })
            }
          >
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseEditWorkflow}>Cancel</Button>
          <Button variant="contained" onClick={handleUpdateWorkflow}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add Step Modal */}
      <Dialog open={openStepModal} onClose={handleCloseStepModal} maxWidth="sm" fullWidth>
        <DialogTitle>
          {insertPosition !== null ? `Insert Step at Position ${insertPosition + 1}` : 'Add Step'}
        </DialogTitle>
        <DialogContent>
          <TextField
            label="Step Name"
            fullWidth
            margin="normal"
            value={stepData.stepName}
            onChange={(e) =>
              setStepData({ ...stepData, stepName: e.target.value })
            }
          />
          <TextField
            label="Step Description"
            fullWidth
            margin="normal"
            multiline
            rows={3}
            value={stepData.stepDescription}
            onChange={(e) =>
              setStepData({ ...stepData, stepDescription: e.target.value })
            }
          />
          <TextField
            select
            label="Assign Roles"
            fullWidth
            margin="normal"
            value={stepData.roles}
            onChange={(e) =>
              setStepData({ ...stepData, roles: e.target.value })
            }
            disabled={loadingRoles}
          >
            {loadingRoles ? (
              <MenuItem value="">
                <Box display="flex" alignItems="center">
                  <CircularProgress size={20} sx={{ mr: 1 }} />
                  Loading roles...
                </Box>
              </MenuItem>
            ) : roles.length === 0 ? (
              <MenuItem value="">
                No roles available
              </MenuItem>
            ) : (
              roles.map((role) => (
                <MenuItem 
                  key={role.roleCode || role.code || role.id} 
                  value={role.roleCode || role.code || role.id}
                >
                  {role.roleName || role.name || role.roleName}
                </MenuItem>
              ))
            )}
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseStepModal}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={insertPosition !== null ? handleInsertStep : handleAddStep}
            disabled={insertingStep}
          >
            {insertingStep ? <CircularProgress size={24} /> : (insertPosition !== null ? 'Insert Step' : 'Add Step')}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Step Modal */}
      <Dialog open={openEditStepModal} onClose={handleCloseEditStepModal} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Step</DialogTitle>
        <DialogContent>
          <TextField
            label="Step Name"
            fullWidth
            margin="normal"
            value={stepData.stepName}
            onChange={(e) =>
              setStepData({ ...stepData, stepName: e.target.value })
            }
          />
          <TextField
            label="Step Description"
            fullWidth
            margin="normal"
            multiline
            rows={3}
            value={stepData.stepDescription}
            onChange={(e) =>
              setStepData({ ...stepData, stepDescription: e.target.value })
            }
          />
          <TextField
            select
            label="Assign Roles"
            fullWidth
            margin="normal"
            value={stepData.roles}
            onChange={(e) =>
              setStepData({ ...stepData, roles: e.target.value })
            }
            disabled={loadingRoles}
          >
            {loadingRoles ? (
              <MenuItem value="">
                <Box display="flex" alignItems="center">
                  <CircularProgress size={20} sx={{ mr: 1 }} />
                  Loading roles...
                </Box>
              </MenuItem>
            ) : roles.length === 0 ? (
              <MenuItem value="">
                No roles available
              </MenuItem>
            ) : (
              roles.map((role) => (
                <MenuItem 
                  key={role.roleCode || role.code || role.id} 
                  value={role.roleCode || role.code || role.id}
                >
                  {role.roleName || role.name || role.roleName}
                </MenuItem>
              ))
            )}
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseEditStepModal}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleUpdateStep}
            disabled={updatingStep}
          >
            {updatingStep ? <CircularProgress size={24} /> : 'Save Changes'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Insert Menu */}
      <Menu
        anchorEl={insertMenuAnchor}
        open={Boolean(insertMenuAnchor)}
        onClose={handleCloseInsertMenu}
      >
        <MenuItem onClick={handleInsertAbove}>Insert Above</MenuItem>
        <MenuItem onClick={handleInsertBelow}>Insert Below</MenuItem>
      </Menu>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default AllWorkflows;