import axios from "axios";
import { API_BASE_URL } from "../Apibaseurl"; // adjust path if needed


export const createWorkflow = async ({ 
  adminToken, 
  workflowName, 
  description, 
  departmentCode 
}) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/workflow/createWorkflow`, {
      adminToken,
      workflowName,
      description,
      departmentCode
    });

    if (response.status === 201) {
      return response.data;
    } else {
      console.error("Workflow creation failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Workflow creation error:", error);
    throw error.response?.data || error;
  }
};


export const addStepToWorkflow = async ({ 
  workflowToken, 
  roleCode, 
  stepName, 
  departmentCode 
}) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/workflow/addStepToWorkflow`, {
      workflowToken,
      roleCode,
      stepName,
      departmentCode
    });

    if (response.status === 201) {
      return response.data;
    } else {
      console.error("Adding step to workflow failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Add step to workflow error:", error);
    throw error.response?.data || error;
  }
};


export const getWorkflows = async (adminToken) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/workflow/getWorkflows`, {
      adminToken: adminToken
    });

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Fetching workflows failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Fetch workflows error:", error);
    throw error.response?.data || error;
  }
};

export const getWorkflowSteps = async (workflowToken) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/workflow/getWorkflowSteps`, {
      workflowToken: workflowToken
    });

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Fetching workflow steps failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Fetch workflow steps error:", error);
    throw error.response?.data || error;
  }
};


export const updateWorkflowStep = async ({ 
  workflowToken, 
  workflowStepCode, 
  stepName, 
  roleCode, 
  departmentCode 
}) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/workflow/updateWorkflowStep`, {
      workflowToken,
      workflowStepCode,
      stepName,
      roleCode,
      departmentCode
    });

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Workflow step update failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Workflow step update error:", error);
    throw error.response?.data || error;
  }
};


export const deleteWorkflowStep = async ({ 
  workflowToken, 
  workflowStepCode 
}) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/workflow/deleteWorkflowStep`,
      { workflowToken, workflowStepCode } // ✅ no extra data wrapper
    );

    if (response.status === 200) {
      return response.data;
    } else {
      console.error("Workflow step deletion failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Workflow step deletion error:", error);
    throw error.response?.data || error;
  }
};



export const insertWorkflowStep = async ({ 
  workflowToken, 
  roleCode, 
  stepName, 
  departmentCode, 
  insertAt 
}) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/workflow/insertWorkflowStep`, {
      workflowToken,
      roleCode,
      stepName,
      departmentCode,
      insertAt
    });

    if (response.status === 201) {
      return response.data;
    } else {
      console.error("Workflow step insertion failed with status:", response.status);
      return null;
    }
  } catch (error) {
    console.error("Workflow step insertion error:", error);
    throw error.response?.data || error;
  }
};