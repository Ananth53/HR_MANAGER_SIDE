// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Button,
//   Container,
//   IconButton,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   TextField,
//   Typography,
//   MenuItem,
//   Select,
//   InputLabel,
//   FormControl,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Collapse,
//   Chip,
//   Avatar,
//   Grid,
//   Snackbar,
//   Alert
// } from '@mui/material';
// import {
//   KeyboardArrowDown,
//   KeyboardArrowUp,
//   Edit,
//   Delete,
//   Groups,
//   Business
// } from '@mui/icons-material';
// import { createDepartment } from '../../services/department'; // Adjust the import path as needed

// const CreateDepartmentPage = () => {
//   const [departments, setDepartments] = useState([]);
//   const [search, setSearch] = useState('');
//   const [filter, setFilter] = useState('');
//   const [open, setOpen] = useState(false);
//   const [editMode, setEditMode] = useState(false);
//   const [editingIndex, setEditingIndex] = useState(null);
//   const [expandedRow, setExpandedRow] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: '',
//     severity: 'success'
//   });

//   const [newDept, setNewDept] = useState({
//     name: '',
//     code: '',
//     roles: '',
//     type: 'General',
//     manager: 'Not assigned'
//   });

//   // Function to get admin token from localStorage
//   const getAdminToken = () => {
//     const token = localStorage.getItem('adminToken');
//     return token || null;
//   };

//   const showSnackbar = (message, severity = 'success') => {
//     setSnackbar({ open: true, message, severity });
//   };

//   const handleSearchChange = (e) => setSearch(e.target.value);
//   const handleFilterChange = (e) => setFilter(e.target.value);

//   const handleOpen = () => {
//     setEditMode(false);
//     setNewDept({
//       name: '',
//       code: '',
//       roles: '',
//       type: 'General',
//       manager: 'Not assigned'
//     });
//     setOpen(true);
//   };

//   const handleEditOpen = (index) => {
//     setEditMode(true);
//     setEditingIndex(index);
//     setNewDept(departments[index]);
//     setOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//   };

//   const handleChange = (e) => {
//     setNewDept({ ...newDept, [e.target.name]: e.target.value });
//   };

//   const handleCreate = async () => {
//     if (!newDept.name || !newDept.code || !newDept.roles) {
//       showSnackbar('Please fill all required fields', 'error');
//       return;
//     }

//     if (editMode) {
//       // Update existing department (local state only for demo)
//       const updatedDepartments = [...departments];
//       updatedDepartments[editingIndex] = newDept;
//       setDepartments(updatedDepartments);
//       showSnackbar('Department updated successfully');
//     } else {
//       try {
//         setLoading(true);

//         const adminToken = getAdminToken();
//         if (!adminToken) {
//           showSnackbar('Admin token not found. Please log in again.', 'error');
//           setLoading(false);
//           return;
//         }

//         const result = await createDepartment({
//           adminToken,
//           departmentName: newDept.name,
//           departmentCode: newDept.code
//         });

//         if (result) {
//           const departmentWithId = {
//             ...newDept,
//             id: result.id || Date.now()
//           };
//           setDepartments([...departments, departmentWithId]);
//           showSnackbar('Department created successfully');
//         } else {
//           showSnackbar('Department creation failed', 'error');
//         }
//       } catch (error) {
//         console.error('API Error:', error);
//         showSnackbar(error.message || 'Department creation failed', 'error');
//       } finally {
//         setLoading(false);
//       }
//     }
//     handleClose();
//   };

//   const handleDelete = (index) => {
//     if (window.confirm('Are you sure you want to delete this department?')) {
//       const updatedDepartments = [...departments];
//       updatedDepartments.splice(index, 1);
//       setDepartments(updatedDepartments);
//       showSnackbar('Department deleted successfully');
//     }
//   };

//   const toggleExpand = (index) => {
//     if (expandedRow === index) {
//       setExpandedRow(null);
//     } else {
//       setExpandedRow(index);
//     }
//   };

//   const filteredDepartments = departments.filter(
//     (dept) =>
//       dept.name.toLowerCase().includes(search.toLowerCase()) &&
//       (filter ? dept.type === filter : true)
//   );

//   const departmentTypes = ['HR', 'IT', 'Finance', 'General', 'Operations', 'Marketing'];

//   return (
//     <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
//       {departments.length === 0 ? (
//         <Box
//           display="flex"
//           flexDirection="column"
//           alignItems="center"
//           justifyContent="center"
//           height="60vh"
//         >
//           <Business sx={{ fontSize: 80, color: 'grey.400', mb: 2 }} />
//           <Typography variant="h6" sx={{ mb: 3, color: 'text.secondary' }}>
//             No Departments Created
//           </Typography>
//           <Button
//             variant="contained"
//             onClick={handleOpen}
//             disabled={loading}
//           >
//             Create Department
//           </Button>
//         </Box>
//       ) : (
//         <Box>
//           {/* Top controls */}
//           <Box
//             display="flex"
//             justifyContent="space-between"
//             alignItems="center"
//             mb={3}
//             flexWrap="wrap"
//             gap={2}
//           >
//             <TextField
//               label="Search Departments"
//               variant="outlined"
//               size="small"
//               value={search}
//               onChange={handleSearchChange}
//               sx={{ minWidth: 250 }}
//             />

//             <Box display="flex" gap={2} alignItems="center" flexWrap="wrap">
//               <FormControl size="small" sx={{ minWidth: 120 }}>
//                 <InputLabel>Department Type</InputLabel>
//                 <Select
//                   value={filter}
//                   onChange={handleFilterChange}
//                   label="Department Type"
//                 >
//                   <MenuItem value="">All Types</MenuItem>
//                   {departmentTypes.map(type => (
//                     <MenuItem key={type} value={type}>{type}</MenuItem>
//                   ))}
//                 </Select>
//               </FormControl>

//               <Button
//                 variant="contained"
//                 onClick={handleOpen}
//                 sx={{ whiteSpace: 'nowrap' }}
//                 disabled={loading}
//               >
//                 Create Department
//               </Button>
//             </Box>
//           </Box>

//           {/* Department Table */}
//           <TableContainer 
//             component={Paper} 
//             sx={{ 
//               boxShadow: 3,
//               borderRadius: 2,
//               overflow: 'hidden'
//             }}
//           >
//             <Table>
//               <TableHead>
//                 <TableRow sx={{ bgcolor: 'primary.main' }}>
//                   <TableCell sx={{ color: 'white', fontWeight: 'bold' }}></TableCell>
//                   <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Department Name</TableCell>
//                   <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Code</TableCell>
//                   <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Type</TableCell>
//                   <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Manager</TableCell>
//                   <TableCell align="center" sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {filteredDepartments.map((dept, index) => (
//                   <React.Fragment key={dept.id || index}>
//                     <TableRow 
//                       sx={{ 
//                         '&:hover': { backgroundColor: 'action.hover' },
//                         cursor: 'pointer'
//                       }}
//                       onClick={() => toggleExpand(index)}
//                     >
//                       <TableCell>
//                         <IconButton size="small">
//                           {expandedRow === index ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
//                         </IconButton>
//                       </TableCell>
//                       <TableCell>
//                         <Box display="flex" alignItems="center">
//                           <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32, mr: 2 }}>
//                             <Business fontSize="small" />
//                           </Avatar>
//                           <Typography fontWeight="medium">{dept.name}</Typography>
//                         </Box>
//                       </TableCell>
//                       <TableCell>
//                         <Chip label={dept.code} color="primary" variant="outlined" />
//                       </TableCell>
//                       <TableCell>
//                         <Chip 
//                           label={dept.type} 
//                           color={
//                             dept.type === 'IT' ? 'secondary' : 
//                             dept.type === 'HR' ? 'success' : 
//                             dept.type === 'Finance' ? 'warning' : 'default'
//                           } 
//                           variant="outlined" 
//                         />
//                       </TableCell>
//                       <TableCell>{dept.manager}</TableCell>
//                       <TableCell align="center">
//                         <IconButton 
//                           color="primary" 
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             handleEditOpen(index);
//                           }}
//                           size="small"
//                         >
//                           <Edit />
//                         </IconButton>
//                         <IconButton 
//                           color="error" 
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             handleDelete(index);
//                           }}
//                           size="small"
//                         >
//                           <Delete />
//                         </IconButton>
//                       </TableCell>
//                     </TableRow>
//                     <TableRow>
//                       <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
//                         <Collapse in={expandedRow === index} timeout="auto" unmountOnExit>
//                           <Box sx={{ margin: 2 }}>
//                             <Typography variant="h6" gutterBottom component="div">
//                               Role Details
//                             </Typography>
//                             <Box sx={{ p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
//                               <Grid container spacing={2}>
//                                 <Grid item xs={12} sm={6}>
//                                   <Box display="flex" alignItems="center" mb={1}>
//                                     <Groups color="action" sx={{ mr: 1 }} />
//                                     <Typography variant="body1" fontWeight="medium">
//                                       Roles in this department:
//                                     </Typography>
//                                   </Box>
//                                   <Typography variant="body2" color="textSecondary">
//                                     {dept.roles.split(',').map((role, i) => (
//                                       <Chip 
//                                         key={i} 
//                                         label={role.trim()} 
//                                         size="small" 
//                                         sx={{ m: 0.5 }} 
//                                         variant="outlined"
//                                       />
//                                     ))}
//                                   </Typography>
//                                 </Grid>
//                                 <Grid item xs={12} sm={6}>
//                                   <Typography variant="body2" gutterBottom>
//                                     <strong>Department Code:</strong> {dept.code}
//                                   </Typography>
//                                   <Typography variant="body2" gutterBottom>
//                                     <strong>Department Type:</strong> {dept.type}
//                                   </Typography>
//                                   <Typography variant="body2">
//                                     <strong>Reporting Manager:</strong> {dept.manager}
//                                   </Typography>
//                                 </Grid>
//                               </Grid>
//                             </Box>
//                           </Box>
//                         </Collapse>
//                       </TableCell>
//                     </TableRow>
//                   </React.Fragment>
//                 ))}
//                 {filteredDepartments.length === 0 && (
//                   <TableRow>
//                     <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
//                       <Business sx={{ fontSize: 60, color: 'grey.300', mb: 1 }} />
//                       <Typography variant="body1" color="textSecondary">
//                         No departments found. Try adjusting your search or create a new department.
//                       </Typography>
//                     </TableCell>
//                   </TableRow>
//                 )}
//               </TableBody>
//             </Table>
//           </TableContainer>
//         </Box>
//       )}

//       {/* Create/Edit Department Modal */}
//       <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
//         <DialogTitle sx={{ bgcolor: 'primary.main', color: 'white' }}>
//           {editMode ? 'Edit Department' : 'Create New Department'}
//         </DialogTitle>
//         <DialogContent>
//           <Box display="flex" flexDirection="column" gap={2.5} mt={2}>
//             <TextField
//               label="Department Name"
//               name="name"
//               value={newDept.name}
//               onChange={handleChange}
//               fullWidth
//               required
//             />
//             <TextField
//               label="Department Code"
//               name="code"
//               value={newDept.code}
//               onChange={handleChange}
//               fullWidth
//               required
//             />
//             <TextField
//               label="Roles (comma separated)"
//               name="roles"
//               value={newDept.roles}
//               onChange={handleChange}
//               fullWidth
//               required
//               helperText="Separate multiple roles with commas"
//             />
//           </Box>
//         </DialogContent>
//         <DialogActions sx={{ p: 2 }}>
//           <Button onClick={handleClose} disabled={loading}>
//             Cancel
//           </Button>
//           <Button 
//             onClick={handleCreate} 
//             variant="contained" 
//             disabled={!newDept.name || !newDept.code || !newDept.roles || loading}
//           >
//             {loading ? 'Processing...' : (editMode ? 'Update' : 'Create')}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar for notifications */}
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={6000}
//         onClose={() => setSnackbar({ ...snackbar, open: false })}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
//       >
//         <Alert 
//           onClose={() => setSnackbar({ ...snackbar, open: false })} 
//           severity={snackbar.severity}
//           sx={{ width: '100%' }}
//         >
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Container>
//   );
// };

// export default CreateDepartmentPage;




// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Button,
//   Container,
//   IconButton,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   TextField,
//   Typography,
//   MenuItem,
//   Select,
//   InputLabel,
//   FormControl,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Collapse,
//   Chip,
//   Avatar,
//   Grid,
//   Snackbar,
//   Alert
// } from '@mui/material';
// import {
//   KeyboardArrowDown,
//   KeyboardArrowUp,
//   Edit,
//   Delete,
//   Groups,
//   Business
// } from '@mui/icons-material';
// import { createDepartment, getDepartments } from '../../services/department'; // Import getDepartments

// const CreateDepartmentPage = () => {
//   const [departments, setDepartments] = useState([]);
//   const [search, setSearch] = useState('');
//   const [filter, setFilter] = useState('');
//   const [open, setOpen] = useState(false);
//   const [editMode, setEditMode] = useState(false);
//   const [editingIndex, setEditingIndex] = useState(null);
//   const [expandedRow, setExpandedRow] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [fetchLoading, setFetchLoading] = useState(true); // New state for fetching departments
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: '',
//     severity: 'success'
//   });

//   const [newDept, setNewDept] = useState({
//     name: '',
//     code: '',
//     roles: '',
//     type: 'General',
//     manager: 'Not assigned'
//   });

//   // Function to get admin token from localStorage
//   const getAdminToken = () => {
//     const token = localStorage.getItem('adminToken');
//     return token || null;
//   };

//   const showSnackbar = (message, severity = 'success') => {
//     setSnackbar({ open: true, message, severity });
//   };

//   // Function to fetch departments from API
//   const fetchDepartments = async () => {
//     try {
//       setFetchLoading(true);
//       const adminToken = getAdminToken();
      
//       if (!adminToken) {
//         showSnackbar('Admin token not found. Please log in again.', 'error');
//         setFetchLoading(false);
//         return;
//       }
      
//       const response = await getDepartments(adminToken);
      
//       if (response && response.departments) {
//         // Transform API response to match your component's expected format
//         const formattedDepartments = response.departments.map(dept => ({
//           id: dept._id || Date.now(), // Use _id from API or generate a temporary ID
//           name: dept.departmentName,
//           code: dept.departmentCode,
//           roles: dept.roles || 'Developer, Tester, Manager', // Default roles if not provided
//           type: dept.type || 'IT', // Default type if not provided
//           manager: dept.manager || 'Not assigned' // Default manager if not provided
//         }));
        
//         setDepartments(formattedDepartments);
//       } else {
//         showSnackbar('Failed to fetch departments', 'error');
//       }
//     } catch (error) {
//       console.error('Error fetching departments:', error);
//       showSnackbar(error.message || 'Error fetching departments', 'error');
//     } finally {
//       setFetchLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchDepartments();
//   }, []);

//   const handleSearchChange = (e) => setSearch(e.target.value);
//   const handleFilterChange = (e) => setFilter(e.target.value);

//   const handleOpen = () => {
//     setEditMode(false);
//     setNewDept({
//       name: '',
//       code: '',
//       roles: '',
//       type: 'General',
//       manager: 'Not assigned'
//     });
//     setOpen(true);
//   };

//   const handleEditOpen = (index) => {
//     setEditMode(true);
//     setEditingIndex(index);
//     setNewDept(departments[index]);
//     setOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//   };

//   const handleChange = (e) => {
//     setNewDept({ ...newDept, [e.target.name]: e.target.value });
//   };

//   const handleCreate = async () => {
//     if (!newDept.name || !newDept.code || !newDept.roles) {
//       showSnackbar('Please fill all required fields', 'error');
//       return;
//     }

//     if (editMode) {
//       // Update existing department (local state only for demo)
//       const updatedDepartments = [...departments];
//       updatedDepartments[editingIndex] = newDept;
//       setDepartments(updatedDepartments);
//       showSnackbar('Department updated successfully');
//     } else {
//       try {
//         setLoading(true);

//         const adminToken = getAdminToken();
//         if (!adminToken) {
//           showSnackbar('Admin token not found. Please log in again.', 'error');
//           setLoading(false);
//           return;
//         }

//         const result = await createDepartment({
//           adminToken,
//           departmentName: newDept.name,
//           departmentCode: newDept.code
//         });

//         if (result) {
//           // Refresh departments list after creation
//           await fetchDepartments();
//           showSnackbar('Department created successfully');
//         } else {
//           showSnackbar('Department creation failed', 'error');
//         }
//       } catch (error) {
//         console.error('API Error:', error);
//         showSnackbar(error.message || 'Department creation failed', 'error');
//       } finally {
//         setLoading(false);
//       }
//     }
//     handleClose();
//   };

//   const handleDelete = (index) => {
//     if (window.confirm('Are you sure you want to delete this department?')) {
//       const updatedDepartments = [...departments];
//       updatedDepartments.splice(index, 1);
//       setDepartments(updatedDepartments);
//       showSnackbar('Department deleted successfully');
//     }
//   };

//   const toggleExpand = (index) => {
//     if (expandedRow === index) {
//       setExpandedRow(null);
//     } else {
//       setExpandedRow(index);
//     }
//   };

//   const filteredDepartments = departments.filter(
//     (dept) =>
//       dept.name.toLowerCase().includes(search.toLowerCase()) &&
//       (filter ? dept.type === filter : true)
//   );

//   const departmentTypes = ['HR', 'IT', 'Finance', 'General', 'Operations', 'Marketing'];

//   return (
//     <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
//       {fetchLoading ? (
//         <Box
//           display="flex"
//           flexDirection="column"
//           alignItems="center"
//           justifyContent="center"
//           height="60vh"
//         >
//           <Typography variant="h6" sx={{ mb: 3, color: 'text.secondary' }}>
//             Loading departments...
//           </Typography>
//         </Box>
//       ) : departments.length === 0 ? (
//         <Box
//           display="flex"
//           flexDirection="column"
//           alignItems="center"
//           justifyContent="center"
//           height="60vh"
//         >
//           <Business sx={{ fontSize: 80, color: 'grey.400', mb: 2 }} />
//           <Typography variant="h6" sx={{ mb: 3, color: 'text.secondary' }}>
//             No Departments Created
//           </Typography>
//           <Button
//             variant="contained"
//             onClick={handleOpen}
//             disabled={loading}
//           >
//             Create Department
//           </Button>
//         </Box>
//       ) : (
//         <Box>
//           {/* Top controls */}
//           <Box
//             display="flex"
//             justifyContent="space-between"
//             alignItems="center"
//             mb={3}
//             flexWrap="wrap"
//             gap={2}
//           >
//             <TextField
//               label="Search Departments"
//               variant="outlined"
//               size="small"
//               value={search}
//               onChange={handleSearchChange}
//               sx={{ minWidth: 250 }}
//             />

//             <Box display="flex" gap={2} alignItems="center" flexWrap="wrap">
//               <FormControl size="small" sx={{ minWidth: 120 }}>
//                 <InputLabel>Department Type</InputLabel>
//                 <Select
//                   value={filter}
//                   onChange={handleFilterChange}
//                   label="Department Type"
//                 >
//                   <MenuItem value="">All Types</MenuItem>
//                   {departmentTypes.map(type => (
//                     <MenuItem key={type} value={type}>{type}</MenuItem>
//                   ))}
//                 </Select>
//               </FormControl>

//               <Button
//                 variant="contained"
//                 onClick={handleOpen}
//                 sx={{ whiteSpace: 'nowrap' }}
//                 disabled={loading}
//               >
//                 Create Department
//               </Button>
//             </Box>
//           </Box>

//           {/* Department Table */}
//           <TableContainer 
//             component={Paper} 
//             sx={{ 
//               boxShadow: 3,
//               borderRadius: 2,
//               overflow: 'hidden'
//             }}
//           >
//             <Table>
//               <TableHead>
//                 <TableRow sx={{ bgcolor: 'primary.main' }}>
//                   <TableCell sx={{ color: 'white', fontWeight: 'bold' }}></TableCell>
//                   <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Department Name</TableCell>
//                   <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Code</TableCell>
//                   <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Type</TableCell>
//                   <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Manager</TableCell>
//                   <TableCell align="center" sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {filteredDepartments.map((dept, index) => (
//                   <React.Fragment key={dept.id || index}>
//                     <TableRow 
//                       sx={{ 
//                         '&:hover': { backgroundColor: 'action.hover' },
//                         cursor: 'pointer'
//                       }}
//                       onClick={() => toggleExpand(index)}
//                     >
//                       <TableCell>
//                         <IconButton size="small">
//                           {expandedRow === index ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
//                         </IconButton>
//                       </TableCell>
//                       <TableCell>
//                         <Box display="flex" alignItems="center">
//                           <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32, mr: 2 }}>
//                             <Business fontSize="small" />
//                           </Avatar>
//                           <Typography fontWeight="medium">{dept.name}</Typography>
//                         </Box>
//                       </TableCell>
//                       <TableCell>
//                         <Chip label={dept.code} color="primary" variant="outlined" />
//                       </TableCell>
//                       <TableCell>
//                         <Chip 
//                           label={dept.type} 
//                           color={
//                             dept.type === 'IT' ? 'secondary' : 
//                             dept.type === 'HR' ? 'success' : 
//                             dept.type === 'Finance' ? 'warning' : 'default'
//                           } 
//                           variant="outlined" 
//                         />
//                       </TableCell>
//                       <TableCell>{dept.manager}</TableCell>
//                       <TableCell align="center">
//                         <IconButton 
//                           color="primary" 
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             handleEditOpen(index);
//                           }}
//                           size="small"
//                         >
//                           <Edit />
//                         </IconButton>
//                         <IconButton 
//                           color="error" 
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             handleDelete(index);
//                           }}
//                           size="small"
//                         >
//                           <Delete />
//                         </IconButton>
//                       </TableCell>
//                     </TableRow>
//                     <TableRow>
//                       <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
//                         <Collapse in={expandedRow === index} timeout="auto" unmountOnExit>
//                           <Box sx={{ margin: 2 }}>
//                             <Typography variant="h6" gutterBottom component="div">
//                               Role Details
//                             </Typography>
//                             <Box sx={{ p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
//                               <Grid container spacing={2}>
//                                 <Grid item xs={12} sm={6}>
//                                   <Box display="flex" alignItems="center" mb={1}>
//                                     <Groups color="action" sx={{ mr: 1 }} />
//                                     <Typography variant="body1" fontWeight="medium">
//                                       Roles in this department:
//                                     </Typography>
//                                   </Box>
//                                   <Typography variant="body2" color="textSecondary">
//                                     {dept.roles.split(',').map((role, i) => (
//                                       <Chip 
//                                         key={i} 
//                                         label={role.trim()} 
//                                         size="small" 
//                                         sx={{ m: 0.5 }} 
//                                         variant="outlined"
//                                       />
//                                     ))}
//                                   </Typography>
//                                 </Grid>
//                                 <Grid item xs={12} sm={6}>
//                                   <Typography variant="body2" gutterBottom>
//                                     <strong>Department Code:</strong> {dept.code}
//                                   </Typography>
//                                   <Typography variant="body2" gutterBottom>
//                                     <strong>Department Type:</strong> {dept.type}
//                                   </Typography>
//                                   <Typography variant="body2">
//                                     <strong>Reporting Manager:</strong> {dept.manager}
//                                   </Typography>
//                                 </Grid>
//                               </Grid>
//                             </Box>
//                           </Box>
//                         </Collapse>
//                       </TableCell>
//                     </TableRow>
//                   </React.Fragment>
//                 ))}
//                 {filteredDepartments.length === 0 && (
//                   <TableRow>
//                     <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
//                       <Business sx={{ fontSize: 60, color: 'grey.300', mb: 1 }} />
//                       <Typography variant="body1" color="textSecondary">
//                         No departments found. Try adjusting your search or create a new department.
//                       </Typography>
//                     </TableCell>
//                   </TableRow>
//                 )}
//               </TableBody>
//             </Table>
//           </TableContainer>
//         </Box>
//       )}

//       {/* Create/Edit Department Modal */}
//       <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
//         <DialogTitle sx={{ bgcolor: 'primary.main', color: 'white' }}>
//           {editMode ? 'Edit Department' : 'Create New Department'}
//         </DialogTitle>
//         <DialogContent>
//           <Box display="flex" flexDirection="column" gap={2.5} mt={2}>
//             <TextField
//               label="Department Name"
//               name="name"
//               value={newDept.name}
//               onChange={handleChange}
//               fullWidth
//               required
//             />
//             <TextField
//               label="Department Code"
//               name="code"
//               value={newDept.code}
//               onChange={handleChange}
//               fullWidth
//               required
//             />
//             <TextField
//               label="Roles (comma separated)"
//               name="roles"
//               value={newDept.roles}
//               onChange={handleChange}
//               fullWidth
//               required
//               helperText="Separate multiple roles with commas"
//             />
//           </Box>
//         </DialogContent>
//         <DialogActions sx={{ p: 2 }}>
//           <Button onClick={handleClose} disabled={loading}>
//             Cancel
//           </Button>
//           <Button 
//             onClick={handleCreate} 
//             variant="contained" 
//             disabled={!newDept.name || !newDept.code || !newDept.roles || loading}
//           >
//             {loading ? 'Processing...' : (editMode ? 'Update' : 'Create')}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar for notifications */}
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={6000}
//         onClose={() => setSnackbar({ ...snackbar, open: false })}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
//       >
//         <Alert 
//           onClose={() => setSnackbar({ ...snackbar, open: false })} 
//           severity={snackbar.severity}
//           sx={{ width: '100%' }}
//         >
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Container>
//   );
// };

// export default CreateDepartmentPage;


import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Container,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Typography,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Collapse,
  Chip,
  Avatar,
  Grid,
  Snackbar,
  Alert
} from '@mui/material';
import {
  KeyboardArrowDown,
  KeyboardArrowUp,
  Edit,
  Delete,
  Groups,
  Business,
  Search,
  Add
} from '@mui/icons-material';
import { createDepartment, getDepartments, editDepartment } from '../../services/department';

const CreateDepartmentPage = () => {
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [expandedRow, setExpandedRow] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  const [newDept, setNewDept] = useState({
    name: '',
    code: '',
    roles: '',
    type: 'General',
    manager: 'Not assigned'
  });

  // Function to get admin token from localStorage
  const getAdminToken = () => {
    const token = localStorage.getItem('adminToken');
    return token || null;
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  // Function to fetch departments from API
  const fetchDepartments = async () => {
    try {
      setFetchLoading(true);
      const adminToken = getAdminToken();
      
      if (!adminToken) {
        showSnackbar('Admin token not found. Please log in again.', 'error');
        setFetchLoading(false);
        return;
      }
      
      const response = await getDepartments(adminToken);
      
      if (response && response.departments) {
        // Transform API response to match your component's expected format
        const formattedDepartments = response.departments.map(dept => ({
          id: dept._id || Date.now(),
          name: dept.departmentName,
          code: dept.departmentCode,
          roles: dept.roles || 'Developer, Tester, Manager',
          type: dept.type || 'IT',
          manager: dept.manager || 'Not assigned'
        }));
        
        setDepartments(formattedDepartments);
      } else {
        showSnackbar('Failed to fetch departments', 'error');
      }
    } catch (error) {
      console.error('Error fetching departments:', error);
      showSnackbar(error.message || 'Error fetching departments', 'error');
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleSearchChange = (e) => setSearch(e.target.value);
  const handleFilterChange = (e) => setFilter(e.target.value);

  const handleOpen = () => {
    setEditMode(false);
    setNewDept({
      name: '',
      code: '',
      roles: '',
      type: 'General',
      manager: 'Not assigned'
    });
    setOpen(true);
  };

  const handleEditOpen = (index) => {
    setEditMode(true);
    setEditingIndex(index);
    setNewDept(departments[index]);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleChange = (e) => {
    setNewDept({ ...newDept, [e.target.name]: e.target.value });
  };

  const handleCreate = async () => {
    if (!newDept.name || !newDept.code || !newDept.roles) {
      showSnackbar('Please fill all required fields', 'error');
      return;
    }

    try {
      setLoading(true);

      const adminToken = getAdminToken();
      if (!adminToken) {
        showSnackbar('Admin token not found. Please log in again.', 'error');
        setLoading(false);
        return;
      }

      if (editMode) {
        // Update existing department via API
        const result = await editDepartment({
          adminToken,
          departmentName: newDept.name,
          departmentCode: newDept.code
        });

        if (result) {
          // Refresh departments list after update
          await fetchDepartments();
          showSnackbar('Department updated successfully');
        } else {
          showSnackbar('Department update failed', 'error');
        }
      } else {
        // Create new department
        const result = await createDepartment({
          adminToken,
          departmentName: newDept.name,
          departmentCode: newDept.code
        });

        if (result) {
          // Refresh departments list after creation
          await fetchDepartments();
          showSnackbar('Department created successfully');
        } else {
          showSnackbar('Department creation failed', 'error');
        }
      }
    } catch (error) {
      console.error('API Error:', error);
      showSnackbar(error.message || (editMode ? 'Department update failed' : 'Department creation failed'), 'error');
    } finally {
      setLoading(false);
      handleClose();
    }
  };

  const handleDelete = (index) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      const updatedDepartments = [...departments];
      updatedDepartments.splice(index, 1);
      setDepartments(updatedDepartments);
      showSnackbar('Department deleted successfully');
    }
  };

  const toggleExpand = (index) => {
    if (expandedRow === index) {
      setExpandedRow(null);
    } else {
      setExpandedRow(index);
    }
  };

  const filteredDepartments = departments.filter(
    (dept) =>
      dept.name.toLowerCase().includes(search.toLowerCase()) &&
      (filter ? dept.type === filter : true)
  );

  const departmentTypes = ['HR', 'IT', 'Finance', 'General', 'Operations', 'Marketing'];

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {fetchLoading ? (
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          height="60vh"
        >
          <Typography variant="h6" sx={{ mb: 3, color: 'text.secondary' }}>
            Loading departments...
          </Typography>
        </Box>
      ) : departments.length === 0 ? (
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          height="60vh"
        >
          <Business sx={{ fontSize: 80, color: 'grey.400', mb: 2 }} />
          <Typography variant="h6" sx={{ mb: 3, color: 'text.secondary' }}>
            No Departments Created
          </Typography>
          <Button
            variant="contained"
            onClick={handleOpen}
            disabled={loading}
            startIcon={<Add />}
          >
            Create Department
          </Button>
        </Box>
      ) : (
        <Box>
          {/* Top controls */}
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={3}
            flexWrap="wrap"
            gap={2}
          >
            <TextField
              label="Search Departments"
              variant="outlined"
              size="small"
              value={search}
              onChange={handleSearchChange}
              sx={{ minWidth: 250 }}
              InputProps={{
                startAdornment: <Search sx={{ color: 'text.secondary', mr: 1 }} />
              }}
            />

            <Box display="flex" gap={2} alignItems="center" flexWrap="wrap">
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>Department Type</InputLabel>
                <Select
                  value={filter}
                  onChange={handleFilterChange}
                  label="Department Type"
                >
                  <MenuItem value="">All Types</MenuItem>
                  {departmentTypes.map(type => (
                    <MenuItem key={type} value={type}>{type}</MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Button
                variant="contained"
                onClick={handleOpen}
                sx={{ whiteSpace: 'nowrap' }}
                disabled={loading}
                startIcon={<Add />}
              >
                Create Department
              </Button>
            </Box>
          </Box>

          {/* Department Table */}
          <TableContainer 
            component={Paper} 
            sx={{ 
              boxShadow: 3,
              borderRadius: 2,
              overflow: 'hidden'
            }}
          >
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: 'primary.main' }}>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', width: 60 }}></TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Department Name</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Code</TableCell>
                  <TableCell align="center" sx={{ color: 'white', fontWeight: 'bold', width: 120 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredDepartments.map((dept, index) => (
                  <React.Fragment key={dept.id || index}>
                    <TableRow 
                      sx={{ 
                        '&:hover': { backgroundColor: 'action.hover' },
                        cursor: 'pointer'
                      }}
                      onClick={() => toggleExpand(index)}
                    >
                      <TableCell>
                        <IconButton size="small">
                          {expandedRow === index ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                        </IconButton>
                      </TableCell>
                      <TableCell>
                        <Box display="flex" alignItems="center">
                          <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32, mr: 2 }}>
                            <Business fontSize="small" />
                          </Avatar>
                          <Box>
                            <Typography fontWeight="medium">{dept.name}</Typography>
                            <Typography variant="body2" color="text.secondary">
                              {dept.type} • {dept.manager}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip label={dept.code} color="primary" variant="outlined" />
                      </TableCell>
                      <TableCell align="center">
                        <IconButton 
                          color="primary" 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditOpen(index);
                          }}
                          size="small"
                        >
                          <Edit />
                        </IconButton>
                        <IconButton 
                          color="error" 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(index);
                          }}
                          size="small"
                        >
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={4}>
                        <Collapse in={expandedRow === index} timeout="auto" unmountOnExit>
                          <Box sx={{ margin: 2 }}>
                            <Typography variant="h6" gutterBottom component="div">
                              Department Details
                            </Typography>
                            <Box sx={{ p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                              <Grid container spacing={2}>
                                <Grid item xs={12} sm={6}>
                                  <Box display="flex" alignItems="center" mb={1}>
                                    <Groups color="action" sx={{ mr: 1 }} />
                                    <Typography variant="body1" fontWeight="medium">
                                      Roles in this department:
                                    </Typography>
                                  </Box>
                                  <Box>
                                    {dept.roles.split(',').map((role, i) => (
                                      <Chip 
                                        key={i} 
                                        label={role.trim()} 
                                        size="small" 
                                        sx={{ m: 0.5 }} 
                                        variant="outlined"
                                      />
                                    ))}
                                  </Box>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                  <Typography variant="body2" gutterBottom>
                                    <strong>Department Code:</strong> {dept.code}
                                  </Typography>
                                  <Typography variant="body2" gutterBottom>
                                    <strong>Department Type:</strong> {dept.type}
                                  </Typography>
                                  <Typography variant="body2">
                                    <strong>Reporting Manager:</strong> {dept.manager}
                                  </Typography>
                                </Grid>
                              </Grid>
                            </Box>
                          </Box>
                        </Collapse>
                      </TableCell>
                    </TableRow>
                  </React.Fragment>
                ))}
                {filteredDepartments.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                      <Business sx={{ fontSize: 60, color: 'grey.300', mb: 1 }} />
                      <Typography variant="body1" color="textSecondary">
                        No departments found. Try adjusting your search or create a new department.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      )}

      {/* Create/Edit Department Modal */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ bgcolor: 'primary.main', color: 'white' }}>
          {editMode ? 'Edit Department' : 'Create New Department'}
        </DialogTitle>
        <DialogContent>
          <Box display="flex" flexDirection="column" gap={2.5} mt={2}>
            <TextField
              label="Department Name"
              name="name"
              value={newDept.name}
              onChange={handleChange}
              fullWidth
              required
            />
            <TextField
              label="Department Code"
              name="code"
              value={newDept.code}
              onChange={handleChange}
              fullWidth
              required
            />
            <TextField
              label="Roles (comma separated)"
              name="roles"
              value={newDept.roles}
              onChange={handleChange}
              fullWidth
              required
              helperText="Separate multiple roles with commas"
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button 
            onClick={handleCreate} 
            variant="contained" 
            disabled={!newDept.name || !newDept.code || !newDept.roles || loading}
          >
            {loading ? 'Processing...' : (editMode ? 'Update' : 'Create')}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={() => setSnackbar({ ...snackbar, open: false })} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default CreateDepartmentPage;