import { lazy } from 'react';
import { Navigate } from 'react-router-dom';

import Loadable from 'components/Loadable';
import DashboardLayout from 'layout/Dashboard';
import PrivateRoute from './PrivateRoute';

const DashboardDefault = Loadable(lazy(() => import('pages/dashboard/default')));
const Color = Loadable(lazy(() => import('pages/component-overview/color')));
const Typography = Loadable(lazy(() => import('pages/component-overview/typography')));
const Shadow = Loadable(lazy(() => import('pages/component-overview/shadows')));
const Members = Loadable(lazy(() => import('pages/utilities/members')));
const SamplePage = Loadable(lazy(() => import('pages/extra-pages/sample-page')));
const Unauthorized = Loadable(lazy(() => import('pages/extra-pages/unauthorized')));
const AllRoles = Loadable(lazy(() => import('pages/roles/AllRoles')));
const CreateDepartment = Loadable(lazy(() => import('pages/department/CreateDepartment')));
const AddEmployee = Loadable(lazy(() => import('pages/department/AddEmployee')));
const CreateWorkflow = Loadable(lazy(() => import('pages/workflow/CreateWorkflow')));
const PendingApprovals = Loadable(lazy(() => import('pages/jobs/PendingApprovals')));
const JobDetailingPage = Loadable(lazy(() => import('pages/jobs/JobDetailingPage')));
const ApprovedJobs = Loadable(lazy(() => import('pages/jobs/ApprovedJobs')));
const JobDetails = Loadable(lazy(() => import('pages/jobs/JobDetails')));
const ApprovalJobs = Loadable(lazy(() => import('pages/jobs/ApprovalJobs')));
const RejectedJobs = Loadable(lazy(() => import('pages/jobs/RejectedJobs')));



const MainRoutes = {
  path: '/',
  element: <PrivateRoute allowedRoles={['admin', 'user','HR','Team Lead','Manager','Team Leader']} />, // wrap protected routes
  children: [
    {
      path: '/',
      element: <DashboardLayout />,
      children: [
        { path: '/', element: <Navigate to="/dashboard" /> },
        { path: 'dashboard', element: <DashboardDefault /> },
        { path: 'typography', element: <Typography /> },
        { path: 'color', element: <Color /> },
        { path: 'shadow', element: <Shadow /> },
        { path: 'sample-page', element: <SamplePage /> },
        { path: 'unauthorized', element: <Unauthorized /> },
        { path: 'members', element: <Members /> },
          { path: 'all-roles', element: <AllRoles /> },
        { path: 'create-department', element: <CreateDepartment /> },
        { path: 'add-employee', element: <AddEmployee /> },
        { path: 'create-workflow', element: <CreateWorkflow /> },
        { path: 'pending-approvals', element: <PendingApprovals /> },
        { path: 'job-detail/:jobId', element: <JobDetailingPage /> },
        { path: 'approved-jobs', element: <ApprovedJobs /> },
        { path: 'approval-jobs', element: <ApprovalJobs /> },
        { path: 'job-details/:jobId', element: <JobDetails /> },
        { path: 'rejected-jobs', element: <RejectedJobs /> },


      ]
    }
  ]
};

export default MainRoutes;
