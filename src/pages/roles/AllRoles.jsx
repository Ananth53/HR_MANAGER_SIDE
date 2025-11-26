// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Button,
//   TextField,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Typography,
//   Select,
//   MenuItem,
//   InputLabel,
//   FormControl,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Snackbar,
//   Alert
// } from '@mui/material';
// import AddIcon from '@mui/icons-material/Add';
// import { createRoleByAdmin } from '../../services/employee'; // Adjust the import path as needed
// import { getRolesByAdmin } from '../../services/employee'; // Import the API function

// const AllRoles = () => {
//   const [roles, setRoles] = useState([]);
//   const [search, setSearch] = useState('');
//   const [filter, setFilter] = useState('');
//   const [loading, setLoading] = useState(true);

//   // Modal state
//   const [open, setOpen] = useState(false);
//   const [newRoleName, setNewRoleName] = useState('');
//   const [newRoleCode, setNewRoleCode] = useState('');

//   // Snackbar state
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: '',
//     severity: 'success'
//   });

//   // Fetch roles on component mount
//   useEffect(() => {
//     fetchRoles();
//   }, []);

//   const fetchRoles = async () => {
//     try {
//       setLoading(true);
//       const adminToken = localStorage.getItem('adminToken');
      
//       if (!adminToken) {
//         showSnackbar('Admin authentication required', 'error');
//         setLoading(false);
//         return;
//       }

//       const result = await getRolesByAdmin(adminToken);
      
//       if (result && result.roles) {
//         setRoles(result.roles);
//       } else {
//         showSnackbar('Failed to fetch roles', 'error');
//         setRoles([]);
//       }
//     } catch (error) {
//       console.error('Error fetching roles:', error);
//       showSnackbar(error.message || 'Failed to fetch roles', 'error');
//       setRoles([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleOpen = () => setOpen(true);
//   const handleClose = () => {
//     setOpen(false);
//     setNewRoleName('');
//     setNewRoleCode('');
//   };

//   const showSnackbar = (message, severity = 'success') => {
//     setSnackbar({ open: true, message, severity });
//   };

//   const handleCloseSnackbar = () => {
//     setSnackbar({ ...snackbar, open: false });
//   };

//   const handleCreateRole = async () => {
//     if (!newRoleName || !newRoleCode) {
//       showSnackbar('Please fill in all required fields', 'error');
//       return;
//     }

//     try {
//       const adminToken = localStorage.getItem('adminToken');
      
//       if (!adminToken) {
//         showSnackbar('Admin authentication required', 'error');
//         return;
//       }

//       const result = await createRoleByAdmin({
//         adminToken,
//         roleName: newRoleName,
//         roleCode: newRoleCode
//       });

//       if (result) {
//         // Refresh the roles list after successful creation
//         fetchRoles();
//         showSnackbar('Role created successfully!');
//         handleClose();
//       } else {
//         showSnackbar('Failed to create role', 'error');
//       }
//     } catch (error) {
//       console.error('Error creating role:', error);
//       showSnackbar(error.message || 'Failed to create role', 'error');
//     }
//   };

//   // Filter roles based on search and filter
//   const filteredRoles = roles.filter(role => {
//     const matchesSearch = role.roleName?.toLowerCase().includes(search.toLowerCase()) || 
//                          role.roleCode?.toLowerCase().includes(search.toLowerCase());
//     const matchesFilter = filter === '' || role.roleCode?.toLowerCase() === filter.toLowerCase();
//     return matchesSearch && matchesFilter;
//   });

//   return (
//     <Box p={3}>
//       {/* Header Section */}
//       <Box
//         display="flex"
//         justifyContent="space-between"
//         alignItems="center"
//         mb={2}
//         flexWrap="wrap"
//         gap={2}
//       >
//         {/* Search Box - Left */}
//         <TextField
//           label="Search Role"
//           variant="outlined"
//           size="small"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />

//         {/* Right Side Controls */}
//         <Box display="flex" gap={2} alignItems="center">
//           {/* Filter */}
//           <FormControl size="small" sx={{ minWidth: 120 }}>
//             <InputLabel>Filter</InputLabel>
//             <Select
//               value={filter}
//               label="Filter"
//               onChange={(e) => setFilter(e.target.value)}
//             >
//               <MenuItem value="">All</MenuItem>
//               <MenuItem value="admin">Admin</MenuItem>
//               <MenuItem value="manager">Manager</MenuItem>
//               <MenuItem value="employee">Employee</MenuItem>
//             </Select>
//           </FormControl>

//           {/* Add Role Button */}
//           <Button
//             variant="contained"
//             color="primary"
//             startIcon={<AddIcon />}
//             onClick={handleOpen}
//           >
//             Add Role
//           </Button>
//         </Box>
//       </Box>

//       {/* Table Section */}
//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Role Name</TableCell>
//               <TableCell>Role Code</TableCell>
//               <TableCell>Created At</TableCell>
//               <TableCell align="center">Actions</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {loading ? (
//               <TableRow>
//                 <TableCell colSpan={4} align="center">
//                   <Typography color="textSecondary">
//                     Loading roles...
//                   </Typography>
//                 </TableCell>
//               </TableRow>
//             ) : filteredRoles.length === 0 ? (
//               <TableRow>
//                 <TableCell colSpan={4} align="center">
//                   <Typography color="textSecondary">
//                     {roles.length === 0 ? 'No roles found' : 'No roles match your search/filter'}
//                   </Typography>
//                 </TableCell>
//               </TableRow>
//             ) : (
//               filteredRoles.map((role, index) => (
//                 <TableRow key={index}>
//                   <TableCell>{role.roleName}</TableCell>
//                   <TableCell>{role.roleCode}</TableCell>
//                   <TableCell>{role.createdAt || 'N/A'}</TableCell>
//                   <TableCell align="center">
//                     <Button size="small">Edit</Button>
//                     <Button size="small" color="error">Delete</Button>
//                   </TableCell>
//                 </TableRow>
//               ))
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* Add Role Modal */}
//       <Dialog open={open} onClose={handleClose}>
//         <DialogTitle>Add Role</DialogTitle>
//         <DialogContent>
//           <TextField
//             autoFocus
//             margin="dense"
//             label="Role Name"
//             fullWidth
//             value={newRoleName}
//             onChange={(e) => setNewRoleName(e.target.value)}
//             required
//           />
//           <TextField
//             margin="dense"
//             label="Role Code"
//             fullWidth
//             value={newRoleCode}
//             onChange={(e) => setNewRoleCode(e.target.value)}
//             required
//           />
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleClose} color="secondary">Cancel</Button>
//           <Button onClick={handleCreateRole} variant="contained" color="primary">
//             Create
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar for notifications */}
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={6000}
//         onClose={handleCloseSnackbar}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
//       >
//         <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Box>
//   );
// };

// export default AllRoles;




import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  IconButton,
  useTheme,
  alpha,
  TablePagination
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { createRoleByAdmin, getRolesByAdmin, editRoleByAdmin } from '../../services/employee';

const AllRoles = () => {
  const theme = useTheme();
  const [roles, setRoles] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);

  // Pagination state
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Modal state for adding role
  const [openAdd, setOpenAdd] = useState(false);
  const [newRoleName, setNewRoleName] = useState('');
  const [newRoleCode, setNewRoleCode] = useState('');

  // Modal state for editing role
  const [openEdit, setOpenEdit] = useState(false);
  const [editingRole, setEditingRole] = useState(null);
  const [editRoleName, setEditRoleName] = useState('');
  const [editRoleCode, setEditRoleCode] = useState('');

  // Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  // Fetch roles on component mount
  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      setLoading(true);
      const adminToken = localStorage.getItem('adminToken');
      
      if (!adminToken) {
        showSnackbar('Admin authentication required', 'error');
        setLoading(false);
        return;
      }

      const result = await getRolesByAdmin(adminToken);
      
      if (result && result.roles) {
        setRoles(result.roles);
      } else {
        showSnackbar('Failed to fetch roles', 'error');
        setRoles([]);
      }
    } catch (error) {
      console.error('Error fetching roles:', error);
      showSnackbar(error.message || 'Failed to fetch roles', 'error');
      setRoles([]);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => setOpenAdd(true);
  const handleCloseAdd = () => {
    setOpenAdd(false);
    setNewRoleName('');
    setNewRoleCode('');
  };

  const handleOpenEdit = (role) => {
    setEditingRole(role);
    setEditRoleName(role.roleName);
    setEditRoleCode(role.roleCode);
    setOpenEdit(true);
  };

  const handleCloseEdit = () => {
    setOpenEdit(false);
    setEditingRole(null);
    setEditRoleName('');
    setEditRoleCode('');
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleCreateRole = async () => {
    if (!newRoleName || !newRoleCode) {
      showSnackbar('Please fill in all required fields', 'error');
      return;
    }

    try {
      const adminToken = localStorage.getItem('adminToken');
      
      if (!adminToken) {
        showSnackbar('Admin authentication required', 'error');
        return;
      }

      const result = await createRoleByAdmin({
        adminToken,
        roleName: newRoleName,
        roleCode: newRoleCode
      });

      if (result) {
        // Refresh the roles list after successful creation
        fetchRoles();
        showSnackbar('Role created successfully!');
        handleCloseAdd();
      } else {
        showSnackbar('Failed to create role', 'error');
      }
    } catch (error) {
      console.error('Error creating role:', error);
      showSnackbar(error.message || 'Failed to create role', 'error');
    }
  };

  const handleUpdateRole = async () => {
    if (!editRoleName || !editRoleCode) {
      showSnackbar('Please fill in all required fields', 'error');
      return;
    }

    try {
      const adminToken = localStorage.getItem('adminToken');
      
      if (!adminToken) {
        showSnackbar('Admin authentication required', 'error');
        return;
      }

      const result = await editRoleByAdmin({
        adminToken,
        roleName: editRoleName,
        roleCode: editRoleCode
      });

      if (result) {
        showSnackbar('Role updated successfully!');
        handleCloseEdit();
        
        // Refresh the roles list
        fetchRoles();
      } else {
        showSnackbar('Failed to update role', 'error');
      }
    } catch (error) {
      console.error('Error updating role:', error);
      showSnackbar(error.message || 'Failed to update role', 'error');
    }
  };

  // Handle page change
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  // Handle rows per page change
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Filter roles based on search and filter
  const filteredRoles = roles.filter(role => {
    const matchesSearch = role.roleName?.toLowerCase().includes(search.toLowerCase()) || 
                         role.roleCode?.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === '' || role.roleCode?.toLowerCase() === filter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  // Calculate paginated roles
  const paginatedRoles = filteredRoles.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box p={3}>
      {/* Header Section */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
        flexWrap="wrap"
        gap={2}
      >
        {/* Search Box */}
        <TextField
          label="Search Role"
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ 
            backgroundColor: theme.palette.background.paper,
            borderRadius: 1,
            minWidth: 300
          }}
        />
        
        {/* Right Side Controls */}
        <Box display="flex" gap={2} alignItems="center" flexWrap="wrap">
          {/* Filter */}
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Filter</InputLabel>
            <Select
              value={filter}
              label="Filter"
              onChange={(e) => setFilter(e.target.value)}
              sx={{ backgroundColor: theme.palette.background.paper }}
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
              <MenuItem value="manager">Manager</MenuItem>
              <MenuItem value="employee">Employee</MenuItem>
            </Select>
          </FormControl>

          {/* Add Role Button */}
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            onClick={handleOpenAdd}
            sx={{ 
              borderRadius: 2,
              px: 2,
              py: 1
            }}
          >
            Add Role
          </Button>
        </Box>
      </Box>

      {/* Table Section */}
      <TableContainer 
        component={Paper} 
        elevation={2}
        sx={{ 
          borderRadius: 2,
          overflow: 'hidden'
        }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ 
              backgroundColor: alpha(theme.palette.primary.main, 0.8),
              '& th': {
                color: 'white',
                fontWeight: 'bold',
                fontSize: '1rem'
              }
            }}>
              <TableCell>Role Name</TableCell>
              <TableCell>Role Code</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={3} align="center" sx={{ py: 3 }}>
                  <Typography color="textSecondary">
                    Loading roles...
                  </Typography>
                </TableCell>
              </TableRow>
            ) : paginatedRoles.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3} align="center" sx={{ py: 3 }}>
                  <Typography color="textSecondary">
                    {roles.length === 0 ? 'No roles found' : 'No roles match your search/filter'}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              paginatedRoles.map((role, index) => (
                <TableRow 
                  key={index}
                  sx={{ 
                    '&:nth-of-type(even)': {
                      backgroundColor: alpha(theme.palette.action.hover, 0.05)
                    },
                    '&:hover': {
                      backgroundColor: alpha(theme.palette.action.hover, 0.1)
                    }
                  }}
                >
                  <TableCell sx={{ fontWeight: 'medium' }}>{role.roleName}</TableCell>
                  <TableCell>
                    <Box 
                      component="span" 
                      sx={{ 
                        px: 1.5,
                        py: 0.5,
                        backgroundColor: alpha(theme.palette.primary.light, 0.2),
                        borderRadius: 1,
                        color: theme.palette.primary.dark,
                        fontWeight: 'medium',
                        fontSize: '0.8rem'
                      }}
                    >
                      {role.roleCode}
                    </Box>
                  </TableCell>
                  <TableCell align="center">
                    <IconButton 
                      color="primary" 
                      size="small"
                      onClick={() => handleOpenEdit(role)}
                      sx={{ 
                        mr: 1,
                        '&:hover': {
                          backgroundColor: alpha(theme.palette.primary.main, 0.1)
                        }
                      }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton 
                      color="error" 
                      size="small"
                      sx={{ 
                        '&:hover': {
                          backgroundColor: alpha(theme.palette.error.main, 0.1)
                        }
                      }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/* Pagination */}
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredRoles.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          sx={{
            borderTop: `1px solid ${theme.palette.divider}`,
            '& .MuiTablePagination-toolbar': {
              padding: '0 16px'
            }
          }}
        />
      </TableContainer>

      {/* Add Role Modal */}
      <Dialog 
        open={openAdd} 
        onClose={handleCloseAdd}
        PaperProps={{
          sx: {
            borderRadius: 2
          }
        }}
      >
        <DialogTitle variant="h6" sx={{ pb: 1 }}>
          Add New Role
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Role Name"
            fullWidth
            value={newRoleName}
            onChange={(e) => setNewRoleName(e.target.value)}
            required
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Role Code"
            fullWidth
            value={newRoleCode}
            onChange={(e) => setNewRoleCode(e.target.value)}
            required
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button 
            onClick={handleCloseAdd} 
            color="secondary"
            variant="outlined"
            sx={{ borderRadius: 2 }}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleCreateRole} 
            variant="contained" 
            color="primary"
            sx={{ borderRadius: 2 }}
          >
            Create
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Role Modal */}
      <Dialog 
        open={openEdit} 
        onClose={handleCloseEdit}
        PaperProps={{
          sx: {
            borderRadius: 2
          }
        }}
      >
        <DialogTitle variant="h6" sx={{ pb: 1 }}>
          Edit Role
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Role Name"
            fullWidth
            value={editRoleName}
            onChange={(e) => setEditRoleName(e.target.value)}
            required
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Role Code"
            fullWidth
            value={editRoleCode}
            onChange={(e) => setEditRoleCode(e.target.value)}
            required
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button 
            onClick={handleCloseEdit} 
            color="secondary"
            variant="outlined"
            sx={{ borderRadius: 2 }}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleUpdateRole} 
            variant="contained" 
            color="primary"
            sx={{ borderRadius: 2 }}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbar.severity} 
          sx={{ 
            width: '100%',
            borderRadius: 2,
            alignItems: 'center'
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AllRoles;