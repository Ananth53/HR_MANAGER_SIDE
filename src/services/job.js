import axios from "axios";
import { API_BASE_URL } from "../Apibaseurl"; // adjust path if needed



export const getOpenJobStepsForEmployee = async (employeeToken) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/employee/getOpenJobStepsForEmployee`, {
      employeeToken: employeeToken
    });

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Fetching open job steps failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Fetch open job steps error:", error);
    throw error.response?.data || error;
  }
};



export const approveOrRejectJobStep = async (jobToken, workflowStepCode, employeeToken, action) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/employee/approveOrRejectJobStep`, {
      jobToken,
      workflowStepCode,
      
      employeeToken,
      action
    });

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Job step action failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Job step action error:", error);
    throw error.response?.data || error;
  }
};