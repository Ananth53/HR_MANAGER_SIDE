// assets
import {
  TeamOutlined,
  BarcodeOutlined,
  BgColorsOutlined,
  FontSizeOutlined
} from '@ant-design/icons';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import ApartmentIcon from '@mui/icons-material/Apartment';   
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';


// icons
const icons = {
  FontSizeOutlined,
  BgColorsOutlined,
  BarcodeOutlined,
  TeamOutlined
};

// ==============================|| MENU ITEMS - UTILITIES ||============================== //

const utilities = {
  id: 'utilities',
  title: 'Menus',
  type: 'group',
  children: [
    // {
    //   id: 'util-members',
    //   title: 'Members & Permissions',
    //   type: 'item',
    //   url: '/members',
    //   icon: icons.TeamOutlined
    // },
    // {
    //   id: 'util-typography',
    //   title: 'Typography',
    //   type: 'item',
    //   url: '/typography',
    //   icon: icons.FontSizeOutlined
    // },
    // {
    //   id: 'util-color',
    //   title: 'Color',
    //   type: 'item',
    //   url: '/color',
    //   icon: icons.BgColorsOutlined
    // },
    // {
    //   id: 'util-shadow',
    //   title: 'Shadow',
    //   type: 'item',
    //   url: '/shadow',
    //   icon: icons.BarcodeOutlined
    // }

    // {
    //   id: 'util-members',
    //   title: 'Job Creation',
    //   type: 'item',
    //    url: '/job-creation',
    //   icon: WorkOutlineIcon
    // },

//     {
//   id: 'all-roles',
//   title: 'All Roles',
//   type: 'item',
//   url: '/all-roles',
//   icon: SupervisorAccountIcon // you can change this to any suitable icon
// },

//     {
//     id: 'create-department',
//     title: 'Create Department',
//     type: 'item',
//     url: '/create-department',
//     icon: ApartmentIcon
//     },

//     {
//       id: 'add-employee',
//       title: 'Add Employee',
//       type: 'item',
//       url: '/add-employee',
//       icon: GroupAddIcon
//     },


//     {
//   id: 'all-workflows',
//   title: 'All Workflows',
//   type: 'item',
//   url: '/create-workflow',
//   icon: AssignmentIcon
// },

// // Pending Jobs Approvals
// {
//   id: 'pending-approvals',
//   title: 'Pending Jobs Approvals',
//   type: 'item',
//   url: '/pending-approvals',
//   icon: PendingActionsIcon
// },

// // Approved Jobs
// {
//   id: 'approved-jobs',
//   title: 'Approved Jobs',
//   type: 'item',
//   url: '/approved-jobs',
//   icon: CheckCircleOutlineIcon
// },

{
  id: 'approval-jobs',
  title: 'Pending Approval Jobs',
  type: 'item',
  url: '/approval-jobs',
  icon: CheckCircleOutlineIcon // you can replace this with any other suitable MUI icon
},
{
  id: 'rejected-jobs',
  title: 'Rejected Jobs',
  type: 'item',
  url: '/rejected-jobs',
  icon: CancelOutlinedIcon // you can replace with another icon if needed
}




  ]

  
};

export default utilities;
