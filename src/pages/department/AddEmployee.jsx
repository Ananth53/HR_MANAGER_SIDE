// import React, { useState, useEffect } from "react";
// import {
//   Box,
//   Button,
//   Container,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogTitle,
//   FormControl,
//   InputLabel,
//   MenuItem,
//   Select,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TextField,
//   Typography,
//   Paper,
//   Alert,
//   Snackbar
// } from "@mui/material";
// import { createEmployeeByAdmin } from "../../services/employee"; // Adjust the import path
// import { getDepartments } from "../../services/department"; // Adjust the import path
// import { getRolesByAdmin } from "../../services/employee"; // Import the roles API function
// import { getAllEmployeesByAdmin } from "../../services/employee"; // Import the getAllEmployeesByAdmin function

// export default function AddEmployeePage() {
//   const [employees, setEmployees] = useState([]);
//   const [departments, setDepartments] = useState([]);
//   const [roles, setRoles] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [departmentsLoading, setDepartmentsLoading] = useState(false);
//   const [rolesLoading, setRolesLoading] = useState(false);
//   const [employeesLoading, setEmployeesLoading] = useState(false);
//   const [alert, setAlert] = useState({ open: false, message: "", severity: "success" });
//   const [newEmployee, setNewEmployee] = useState({
//     name: "",
//     email: "",
//     password: "",
//     departmentCode: "",
//     roleCode: ""
//   });

//   // Fetch employees, departments and roles on component mount
//   useEffect(() => {
//     const fetchData = async () => {
//       // Fetch employees
//       setEmployeesLoading(true);
//       try {
//         const adminToken = localStorage.getItem("adminToken") || "your-admin-token-here";
        
//         const employeesData = await getAllEmployeesByAdmin(adminToken);
//         if (employeesData && employeesData.employees) {
//           setEmployees(employeesData.employees.map(emp => ({
//             name: emp.name,
//             email: emp.email,
//             code: emp.employeeToken,
//             department: emp.Department ? emp.Department.departmentName : '',
//             role: emp.Role ? emp.Role.roleName : ''
//           })));
//         }
//       } catch (error) {
//         console.error("Error fetching employees:", error);
//         setAlert({
//           open: true,
//           message: "Failed to load employees",
//           severity: "error"
//         });
//       } finally {
//         setEmployeesLoading(false);
//       }

//       // Fetch departments
//       setDepartmentsLoading(true);
//       try {
//         const adminToken = localStorage.getItem("adminToken") || "your-admin-token-here";
        
//         const departmentsData = await getDepartments(adminToken);
//         if (departmentsData) {
//           setDepartments(departmentsData.departments || departmentsData);
//         }
//       } catch (error) {
//         console.error("Error fetching departments:", error);
//         setAlert({
//           open: true,
//           message: "Failed to load departments",
//           severity: "error"
//         });
//       } finally {
//         setDepartmentsLoading(false);
//       }

//       // Fetch roles
//       setRolesLoading(true);
//       try {
//         const adminToken = localStorage.getItem("adminToken") || "your-admin-token-here";
        
//         const rolesData = await getRolesByAdmin(adminToken);
//         if (rolesData) {
//           setRoles(rolesData.roles || rolesData);
//         }
//       } catch (error) {
//         console.error("Error fetching roles:", error);
//         setAlert({
//           open: true,
//           message: "Failed to load roles",
//           severity: "error"
//         });
//       } finally {
//         setRolesLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   const handleOpen = () => setOpen(true);
//   const handleClose = () => {
//     setOpen(false);
//     setNewEmployee({ name: "", email: "", password: "", departmentCode: "", roleCode: "" });
//   };

//   const handleChange = (e) => {
//     setNewEmployee({ ...newEmployee, [e.target.name]: e.target.value });
//   };

//   const handleAddEmployee = async () => {
//     if (!newEmployee.name || !newEmployee.email || !newEmployee.password) {
//       setAlert({
//         open: true,
//         message: "Please fill all required fields",
//         severity: "error"
//       });
//       return;
//     }

//     setLoading(true);
//     try {
//       const adminToken = localStorage.getItem("adminToken") || "your-admin-token-here";
      
//       const result = await createEmployeeByAdmin({
//         adminToken,
//         name: newEmployee.name,
//         email: newEmployee.email,
//         password: newEmployee.password,
//         departmentCode: newEmployee.departmentCode,
//         roleCode: newEmployee.roleCode
//       });

//       if (result) {
//         // Refresh the employees list
//         try {
//           const employeesData = await getAllEmployeesByAdmin(adminToken);
//           if (employeesData && employeesData.employees) {
//             setEmployees(employeesData.employees.map(emp => ({
//               name: emp.name,
//               email: emp.email,
//               code: emp.employeeToken,
//               department: emp.Department ? emp.Department.departmentName : '',
//               role: emp.Role ? emp.Role.roleName : ''
//             })));
//           }
//         } catch (error) {
//           console.error("Error refreshing employees:", error);
//         }
        
//         setAlert({
//           open: true,
//           message: "Employee created successfully!",
//           severity: "success"
//         });
        
//         handleClose();
//       }
//     } catch (error) {
//       console.error("Error creating employee:", error);
//       setAlert({
//         open: true,
//         message: error.message || "Failed to create employee",
//         severity: "error"
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCloseAlert = () => {
//     setAlert({ ...alert, open: false });
//   };

//   return (
//     <Container sx={{ mt: 4 }}>
//       <Snackbar
//         open={alert.open}
//         autoHideDuration={6000}
//         onClose={handleCloseAlert}
//         anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
//       >
//         <Alert onClose={handleCloseAlert} severity={alert.severity} sx={{ width: '100%' }}>
//           {alert.message}
//         </Alert>
//       </Snackbar>

//       <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
//         <Typography variant="h5">Employees</Typography>
//         <Button variant="contained" color="primary" onClick={handleOpen}>
//           Add Employee
//         </Button>
//       </Box>

//       {/* Employee Table */}
//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell><b>Employee Name</b></TableCell>
//               <TableCell><b>Email</b></TableCell>
//               <TableCell><b>Employee Code</b></TableCell>
//               <TableCell><b>Department</b></TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {employeesLoading ? (
//               <TableRow>
//                 <TableCell colSpan={4} align="center">
//                   Loading employees...
//                 </TableCell>
//               </TableRow>
//             ) : employees.length === 0 ? (
//               <TableRow>
//                 <TableCell colSpan={4} align="center">
//                   No employees found
//                 </TableCell>
//               </TableRow>
//             ) : (
//               employees.map((emp, index) => (
//                 <TableRow key={index}>
//                   <TableCell>{emp.name}</TableCell>
//                   <TableCell>{emp.email}</TableCell>
//                   <TableCell>{emp.code}</TableCell>
//                   <TableCell>{emp.department}</TableCell>
//                 </TableRow>
//               ))
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* Add Employee Modal */}
//       <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
//         <DialogTitle>Add Employee</DialogTitle>
//         <DialogContent>
//           <TextField
//             margin="dense"
//             label="Employee Name"
//             name="name"
//             value={newEmployee.name}
//             onChange={handleChange}
//             fullWidth
//             required
//           />
//           <TextField
//             margin="dense"
//             label="Email"
//             name="email"
//             type="email"
//             value={newEmployee.email}
//             onChange={handleChange}
//             fullWidth
//             required
//           />
//           <TextField
//             margin="dense"
//             label="Password"
//             name="password"
//             type="password"
//             value={newEmployee.password}
//             onChange={handleChange}
//             fullWidth
//             required
//           />
//           <FormControl fullWidth margin="dense">
//             <InputLabel>Department</InputLabel>
//             <Select
//               name="departmentCode"
//               value={newEmployee.departmentCode}
//               onChange={handleChange}
//               label="Department"
//               disabled={departmentsLoading}
//             >
//               {departmentsLoading ? (
//                 <MenuItem value="">Loading departments...</MenuItem>
//               ) : (
//                 departments.map((dept) => (
//                   <MenuItem key={dept.departmentCode || dept.code} value={dept.departmentCode || dept.code}>
//                     {dept.departmentName || dept.name}
//                   </MenuItem>
//                 ))
//               )}
//             </Select>
//           </FormControl>
//           <FormControl fullWidth margin="dense">
//             <InputLabel>Role</InputLabel>
//             <Select
//               name="roleCode"
//               value={newEmployee.roleCode}
//               onChange={handleChange}
//               label="Role"
//               disabled={rolesLoading}
//             >
//               {rolesLoading ? (
//                 <MenuItem value="">Loading roles...</MenuItem>
//               ) : (
//                 roles.map((role) => (
//                   <MenuItem key={role.roleCode || role.code} value={role.roleCode || role.code}>
//                     {role.roleName || role.name}
//                   </MenuItem>
//                 ))
//               )}
//             </Select>
//           </FormControl>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleClose} color="secondary" disabled={loading}>
//             Cancel
//           </Button>
//           <Button 
//             onClick={handleAddEmployee} 
//             variant="contained" 
//             color="primary"
//             disabled={loading || departmentsLoading || rolesLoading}
//           >
//             {loading ? "Creating..." : "Add Employee"}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Container>
//   );
// }



import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Paper,
  Alert,
  Snackbar,
  IconButton,
  CircularProgress,
  useTheme,
  useMediaQuery
} from "@mui/material";
import {
  Edit as EditIcon,
  Delete as DeleteIcon
} from "@mui/icons-material";
import { createEmployeeByAdmin, editEmployeeByAdmin, getRolesByAdmin, getAllEmployeesByAdmin } from "../../services/employee";
import { getDepartments } from "../../services/department";

export default function AddEmployeePage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [roles, setRoles] = useState([]);
  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [departmentsLoading, setDepartmentsLoading] = useState(false);
  const [rolesLoading, setRolesLoading] = useState(false);
  const [employeesLoading, setEmployeesLoading] = useState(false);
  const [alert, setAlert] = useState({ open: false, message: "", severity: "success" });
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    email: "",
    password: "",
    departmentCode: "",
    roleCode: ""
  });
  const [editEmployee, setEditEmployee] = useState({
    id: "",
    name: "",
    email: "",
    departmentCode: "",
    roleCode: ""
  });

  // Fetch employees, departments and roles on component mount
  useEffect(() => {
    const fetchData = async () => {
      // Fetch employees
      setEmployeesLoading(true);
      try {
        const adminToken = localStorage.getItem("adminToken") || "your-admin-token-here";
        
        const employeesData = await getAllEmployeesByAdmin(adminToken);
        if (employeesData && employeesData.employees) {
          setEmployees(employeesData.employees.map(emp => ({
            id: emp.employeeToken,
            name: emp.name,
            email: emp.email,
            code: emp.employeeToken,
            department: emp.department ? emp.department.departmentName : '',
            departmentCode: emp.department ? emp.department.departmentCode : '',
            role: emp.role ? emp.role.roleName : '',
            roleCode: emp.role ? emp.role.roleCode : ''
          })));
        }
      } catch (error) {
        console.error("Error fetching employees:", error);
        setAlert({
          open: true,
          message: "Failed to load employees",
          severity: "error"
        });
      } finally {
        setEmployeesLoading(false);
      }

      // Fetch departments
      setDepartmentsLoading(true);
      try {
        const adminToken = localStorage.getItem("adminToken") || "your-admin-token-here";
        
        const departmentsData = await getDepartments(adminToken);
        if (departmentsData) {
          setDepartments(departmentsData.departments || departmentsData);
        }
      } catch (error) {
        console.error("Error fetching departments:", error);
        setAlert({
          open: true,
          message: "Failed to load departments",
          severity: "error"
        });
      } finally {
        setDepartmentsLoading(false);
      }

      // Fetch roles
      setRolesLoading(true);
      try {
        const adminToken = localStorage.getItem("adminToken") || "your-admin-token-here";
        
        const rolesData = await getRolesByAdmin(adminToken);
        if (rolesData) {
          setRoles(rolesData.roles || rolesData);
        }
      } catch (error) {
        console.error("Error fetching roles:", error);
        setAlert({
          open: true,
          message: "Failed to load roles",
          severity: "error"
        });
      } finally {
        setRolesLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleOpenAdd = () => setOpenAdd(true);
  const handleCloseAdd = () => {
    setOpenAdd(false);
    setNewEmployee({ name: "", email: "", password: "", departmentCode: "", roleCode: "" });
  };

  const handleOpenEdit = (employee) => {
    setEditEmployee({
      id: employee.id,
      name: employee.name,
      email: employee.email,
      departmentCode: employee.departmentCode,
      roleCode: employee.roleCode
    });
    setOpenEdit(true);
  };

  const handleCloseEdit = () => {
    setOpenEdit(false);
    setEditEmployee({ id: "", name: "", email: "", departmentCode: "", roleCode: "" });
  };

  const handleChange = (e) => {
    setNewEmployee({ ...newEmployee, [e.target.name]: e.target.value });
  };

  const handleEditChange = (e) => {
    setEditEmployee({ ...editEmployee, [e.target.name]: e.target.value });
  };

  const handleAddEmployee = async () => {
    if (!newEmployee.name || !newEmployee.email || !newEmployee.password) {
      setAlert({
        open: true,
        message: "Please fill all required fields",
        severity: "error"
      });
      return;
    }

    setLoading(true);
    try {
      const adminToken = localStorage.getItem("adminToken") || "your-admin-token-here";
      
      const result = await createEmployeeByAdmin({
        adminToken,
        name: newEmployee.name,
        email: newEmployee.email,
        password: newEmployee.password,
        departmentCode: newEmployee.departmentCode,
        roleCode: newEmployee.roleCode
      });

      if (result) {
        // Refresh the employees list
        try {
          const employeesData = await getAllEmployeesByAdmin(adminToken);
          if (employeesData && employeesData.employees) {
            setEmployees(employeesData.employees.map(emp => ({
              id: emp.employeeToken,
              name: emp.name,
              email: emp.email,
              code: emp.employeeToken,
              department: emp.department ? emp.department.departmentName : '',
              departmentCode: emp.department ? emp.department.departmentCode : '',
              role: emp.role ? emp.role.roleName : '',
              roleCode: emp.role ? emp.role.roleCode : ''
            })));
          }
        } catch (error) {
          console.error("Error refreshing employees:", error);
        }
        
        setAlert({
          open: true,
          message: "Employee created successfully!",
          severity: "success"
        });
        
        handleCloseAdd();
      }
    } catch (error) {
      console.error("Error creating employee:", error);
      setAlert({
        open: true,
        message: error.message || "Failed to create employee",
        severity: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEditEmployee = async () => {
    if (!editEmployee.name || !editEmployee.email) {
      setAlert({
        open: true,
        message: "Please fill all required fields",
        severity: "error"
      });
      return;
    }

    setEditing(true);
    try {
      const adminToken = localStorage.getItem("adminToken") || "your-admin-token-here";
      
      const result = await editEmployeeByAdmin({
        adminToken,
        employeeToken: editEmployee.id,
        name: editEmployee.name,
        email: editEmployee.email,
        departmentCode: editEmployee.departmentCode,
        roleCode: editEmployee.roleCode
      });

      if (result) {
        // Refresh the employees list
        try {
          const employeesData = await getAllEmployeesByAdmin(adminToken);
          if (employeesData && employeesData.employees) {
            setEmployees(employeesData.employees.map(emp => ({
              id: emp.employeeToken,
              name: emp.name,
              email: emp.email,
              code: emp.employeeToken,
              department: emp.department ? emp.department.departmentName : '',
              departmentCode: emp.department ? emp.department.departmentCode : '',
              role: emp.role ? emp.role.roleName : '',
              roleCode: emp.role ? emp.role.roleCode : ''
            })));
          }
        } catch (error) {
          console.error("Error refreshing employees:", error);
        }
        
        setAlert({
          open: true,
          message: "Employee updated successfully!",
          severity: "success"
        });
        
        handleCloseEdit();
      }
    } catch (error) {
      console.error("Error updating employee:", error);
      setAlert({
        open: true,
        message: error.message || "Failed to update employee",
        severity: "error"
      });
    } finally {
      setEditing(false);
    }
  };

  const handleDeleteEmployee = (employeeId) => {
    // In a real application, you would call an API to delete the employee here
    // For now, we'll just simulate the deletion
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees(employees.filter(emp => emp.id !== employeeId));
      setAlert({
        open: true,
        message: "Employee deleted successfully!",
        severity: "success"
      });
    }
  };

  const handleCloseAlert = () => {
    setAlert({ ...alert, open: false });
  };

  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Snackbar
        open={alert.open}
        autoHideDuration={6000}
        onClose={handleCloseAlert}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseAlert} severity={alert.severity} sx={{ width: '100%' }}>
          {alert.message}
        </Alert>
      </Snackbar>

      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold" color="primary">
          Employee Management
        </Typography>
        <Button variant="contained" color="primary" onClick={handleOpenAdd} sx={{ borderRadius: 2 }}>
          Add Employee
        </Button>
      </Box>

      {/* Employee Table */}
      <Paper elevation={3} sx={{ borderRadius: 2, overflow: 'hidden' }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: theme.palette.primary.main }}>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Employee Name</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Email</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Department</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Role</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }} align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {employeesLoading ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : employees.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                    <Typography variant="body1" color="textSecondary">
                      No employees found
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                employees.map((emp) => (
                  <TableRow key={emp.id} hover>
                    <TableCell>{emp.name}</TableCell>
                    <TableCell>{emp.email}</TableCell>
                    <TableCell>{emp.department}</TableCell>
                    <TableCell>{emp.role}</TableCell>
                    <TableCell align="center">
                      <IconButton 
                        color="primary" 
                        onClick={() => handleOpenEdit(emp)}
                        sx={{ mr: 1 }}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton 
                        color="error" 
                        onClick={() => handleDeleteEmployee(emp.id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Add Employee Modal */}
      <Dialog open={openAdd} onClose={handleCloseAdd} fullWidth maxWidth="sm">
        <DialogTitle sx={{ bgcolor: theme.palette.primary.main, color: 'white' }}>
          Add New Employee
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          <TextField
            margin="dense"
            label="Employee Name"
            name="name"
            value={newEmployee.name}
            onChange={handleChange}
            fullWidth
            required
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Email"
            name="email"
            type="email"
            value={newEmployee.email}
            onChange={handleChange}
            fullWidth
            required
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Password"
            name="password"
            type="password"
            value={newEmployee.password}
            onChange={handleChange}
            fullWidth
            required
            sx={{ mb: 2 }}
          />
          <FormControl fullWidth margin="dense" sx={{ mb: 2 }}>
            <InputLabel>Department</InputLabel>
            <Select
              name="departmentCode"
              value={newEmployee.departmentCode}
              onChange={handleChange}
              label="Department"
              disabled={departmentsLoading}
            >
              {departmentsLoading ? (
                <MenuItem value="">Loading departments...</MenuItem>
              ) : (
                departments.map((dept) => (
                  <MenuItem key={dept.departmentCode || dept.code} value={dept.departmentCode || dept.code}>
                    {dept.departmentName || dept.name}
                  </MenuItem>
                ))
              )}
            </Select>
          </FormControl>
          <FormControl fullWidth margin="dense">
            <InputLabel>Role</InputLabel>
            <Select
              name="roleCode"
              value={newEmployee.roleCode}
              onChange={handleChange}
              label="Role"
              disabled={rolesLoading}
            >
              {rolesLoading ? (
                <MenuItem value="">Loading roles...</MenuItem>
              ) : (
                roles.map((role) => (
                  <MenuItem key={role.roleCode || role.code} value={role.roleCode || role.code}>
                    {role.roleName || role.name}
                  </MenuItem>
                ))
              )}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCloseAdd} color="secondary" disabled={loading}>
            Cancel
          </Button>
          <Button 
            onClick={handleAddEmployee} 
            variant="contained" 
            color="primary"
            disabled={loading || departmentsLoading || rolesLoading}
          >
            {loading ? <CircularProgress size={24} /> : "Add Employee"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Employee Modal */}
      <Dialog open={openEdit} onClose={handleCloseEdit} fullWidth maxWidth="sm">
        <DialogTitle sx={{ bgcolor: theme.palette.primary.main, color: 'white' }}>
          Edit Employee
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          <TextField
            margin="dense"
            label="Employee Name"
            name="name"
            value={editEmployee.name}
            onChange={handleEditChange}
            fullWidth
            required
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Email"
            name="email"
            type="email"
            value={editEmployee.email}
            onChange={handleEditChange}
            fullWidth
            required
            sx={{ mb: 2 }}
          />
          <FormControl fullWidth margin="dense" sx={{ mb: 2 }}>
            <InputLabel>Department</InputLabel>
            <Select
              name="departmentCode"
              value={editEmployee.departmentCode}
              onChange={handleEditChange}
              label="Department"
            >
              {departments.map((dept) => (
                <MenuItem key={dept.departmentCode || dept.code} value={dept.departmentCode || dept.code}>
                  {dept.departmentName || dept.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth margin="dense">
            <InputLabel>Role</InputLabel>
            <Select
              name="roleCode"
              value={editEmployee.roleCode}
              onChange={handleEditChange}
              label="Role"
            >
              {roles.map((role) => (
                <MenuItem key={role.roleCode || role.code} value={role.roleCode || role.code}>
                  {role.roleName || role.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCloseEdit} color="secondary" disabled={editing}>
            Cancel
          </Button>
          <Button 
            onClick={handleEditEmployee} 
            variant="contained" 
            color="primary"
            disabled={editing}
          >
            {editing ? <CircularProgress size={24} /> : "Save Changes"}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}