import axios from "axios";
import { API_BASE_URL } from "../Apibaseurl"; // adjust path if needed

export const createRoleByAdmin = async ({ 
  adminToken, 
  roleName, 
  roleCode 
}) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/department/createRole`, {
      adminToken,
      roleName,
      roleCode
    });

    if (response.status === 201) {
      return response.data;
    } else {
      console.error("Role creation failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Role creation error:", error);
    throw error.response?.data || error;
  }
};

export const createEmployeeByAdmin = async ({ 
  adminToken, 
  name, 
  email, 
  password, 
  departmentCode, 
  roleCode 
}) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/admin/createEmployeeByAdmin`, {
      adminToken,
      name,
      email,
      password,
      departmentCode,
      roleCode
    });

    if (response.status === 201) {
      return response.data;
    } else {
      console.error("Employee creation failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Employee creation error:", error);
    throw error.response?.data || error;
  }
};

export const editEmployeeByAdmin = async ({ 
  adminToken, 
  employeeToken, 
  name, 
  email, 
  departmentCode, 
  roleCode 
}) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/admin/editEmployeeByAdmin`, {
      adminToken,
      employeeToken,
      name,
      email,
      departmentCode,
      roleCode
    });

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Employee update failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Employee update error:", error);
    throw error.response?.data || error;
  }
};


export const deleteEmployeeByAdmin = async ({ 
  adminToken, 
  employeeToken 
}) => {
  try {
    const response = await axios.delete(`${API_BASE_URL}/employee/delete`, {
      data: {
        adminToken,
        employeeToken
      }
    });

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Employee deletion failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Employee deletion error:", error);
    throw error.response?.data || error;
  }
};

export const getAllEmployeesByAdmin = async (adminToken) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/admin/getAllEmployeesByAdmin`, {
      adminToken: adminToken
    });

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Fetching employees failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Fetch employees error:", error);
    throw error.response?.data || error;
  }
};

export const getRolesByAdmin = async (adminToken) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/department/getRolesByAdmin`, {
      adminToken: adminToken
    });

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Fetching roles failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Fetch roles error:", error);
    throw error.response?.data || error;
  }
};


export const editRoleByAdmin = async ({ 
  adminToken, 
  roleName, 
  roleCode 
}) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/department/editRole`, { // Changed to PUT method
      adminToken,
      roleName,
      roleCode
    });

    if (response.status === 200) { // Changed to 200 for successful update
      return response.data;
    } else {
      console.error("Role update failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Role update error:", error);
    throw error.response?.data || error;
  }
};