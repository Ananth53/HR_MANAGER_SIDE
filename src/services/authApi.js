// export const loginUser = async ({ email, password }) => {
//   await new Promise((resolve) => setTimeout(resolve, 1000));

//   if (email === 'info@codedthemes.com' && password === '123456') {
//     return {
//       success: true,
//       token: 'fake-jwt-token',
//       user: {
//         email,
//         role: 'superadmin'
//       }
//     };
//   } else {
//     throw new Error('Invalid email or password');
//   }
// };

// export const registerAdmin = async ({ firstname, lastname, email, password, company }) => {
//   await new Promise((resolve) => setTimeout(resolve, 1000));

//   return {
//     success: true,
//     user: {
//       id: 1,
//       firstname,
//       lastname,
//       email,
//       company,
//       token: 'new-user-token'
//     }
//   };
// };

// export const registerUser = async ({ firstname, lastname, email, phone, gender, yoe, password }) => {
//   await new Promise((resolve) => setTimeout(resolve, 1000));

//   return {
//     success: true,
//     user: {
//       id: 2,
//       firstname,
//       lastname,
//       email,
//       phone,
//       yoe,
//       token: 'new-user-token'
//     }
//   };
// };


import axios from "axios";
import { API_BASE_URL } from "../Apibaseurl"; // adjust path if needed

export const registerOrganisationWithAdmin = async ({ organisationName, adminName, email, password }) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/admin/registerOrganisationWithAdmin`, {
      organisationName,
      adminName,
      email,
      password
    });

    if (response.status === 201) {
      return response.data;
    } else {
      console.error("Registration failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Registration error:", error);
    throw error.response?.data || error;
  }
};

// export const adminLogin = async ({ email, password }) => {
//   try {
//     const response = await axios.post(`${API_BASE_URL}/admin/adminLogin`, {
//       email,
//       password
//     });

//     if (response.status === 200) {
//       const { adminToken } = response.data;

//       // Store token in localStorage
//       if (adminToken) {
//         localStorage.setItem("adminToken", adminToken);
//       }

//       return response.data;
//     } else {
//       console.error("Login failed with status:", response.status);
//       return null;
//     }
//   } catch (error) {
//     console.error("Login error:", error);
//     throw error.response?.data || error;
//   }
// };

export const employeeLogin = async ({ email, password }) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/employee/employeeLogin`, {
      email,
      password
    });

    if (response.status === 200) {
      const { accessToken, employeeToken, name, email: userEmail, role, organisationId } = response.data;

      // Store tokens and user info in localStorage
      if (accessToken) {
        localStorage.setItem("accessToken", accessToken);
      }
      if (employeeToken) {
        localStorage.setItem("employeeToken", employeeToken);
      }
      
      // Store user details for easy access
      localStorage.setItem("userName", name);
      localStorage.setItem("userEmail", userEmail);
      localStorage.setItem("userRole", role);
      localStorage.setItem("organisationId", organisationId);

      return response.data;
    } else {
      console.error("Login failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Login error:", error);
    throw error.response?.data || error;
  }
};