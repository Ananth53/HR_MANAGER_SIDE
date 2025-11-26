// // material-ui
// import Avatar from '@mui/material/Avatar';
// import AvatarGroup from '@mui/material/AvatarGroup';
// import Button from '@mui/material/Button';
// import Grid from '@mui/material/Grid';
// import List from '@mui/material/List';
// import ListItem from '@mui/material/ListItem';
// import ListItemAvatar from '@mui/material/ListItemAvatar';
// import ListItemButton from '@mui/material/ListItemButton';
// import ListItemText from '@mui/material/ListItemText';
// import Stack from '@mui/material/Stack';
// import Typography from '@mui/material/Typography';
// import Box from '@mui/material/Box';

// // project imports
// import MainCard from 'components/MainCard';
// import AnalyticEcommerce from 'components/cards/statistics/AnalyticEcommerce';
// import MonthlyBarChart from 'sections/dashboard/default/MonthlyBarChart';
// import ReportAreaChart from 'sections/dashboard/default/ReportAreaChart';
// import UniqueVisitorCard from 'sections/dashboard/default/UniqueVisitorCard';
// import SaleReportCard from 'sections/dashboard/default/SaleReportCard';
// import OrdersTable from 'sections/dashboard/default/OrdersTable';

// // assets
// import GiftOutlined from '@ant-design/icons/GiftOutlined';
// import MessageOutlined from '@ant-design/icons/MessageOutlined';
// import SettingOutlined from '@ant-design/icons/SettingOutlined';

// import avatar1 from 'assets/images/users/avatar-1.png';
// import avatar2 from 'assets/images/users/avatar-2.png';
// import avatar3 from 'assets/images/users/avatar-3.png';
// import avatar4 from 'assets/images/users/avatar-4.png';

// // avatar style
// const avatarSX = {
//   width: 36,
//   height: 36,
//   fontSize: '1rem'
// };

// // action style
// const actionSX = {
//   mt: 0.75,
//   ml: 1,
//   top: 'auto',
//   right: 'auto',
//   alignSelf: 'flex-start',
//   transform: 'none'
// };

// // ==============================|| DASHBOARD - DEFAULT ||============================== //

// export default function DashboardDefault() {
//   return (
//     <Grid container rowSpacing={4.5} columnSpacing={2.75}>
//       {/* row 1 */}
//       <Grid sx={{ mb: -2.25 }} size={12}>
//         <Typography variant="h5">Dashboard</Typography>
//       </Grid>
//       <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
//         <AnalyticEcommerce title="Total Page Views" count="4,42,236" percentage={59.3} extra="35,000" />
//       </Grid>
//       <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
//         <AnalyticEcommerce title="Total Users" count="78,250" percentage={70.5} extra="8,900" />
//       </Grid>
//       <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
//         <AnalyticEcommerce title="Total Order" count="18,800" percentage={27.4} isLoss color="warning" extra="1,943" />
//       </Grid>
//       <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
//         <AnalyticEcommerce title="Total Sales" count="35,078" percentage={27.4} isLoss color="warning" extra="20,395" />
//       </Grid>
//       <Grid sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} size={{ md: 8 }} />
//       {/* row 2 */}
//       <Grid size={{ xs: 12, md: 7, lg: 8 }}>
//         <UniqueVisitorCard />
//       </Grid>
//       <Grid size={{ xs: 12, md: 5, lg: 4 }}>
//         <Grid container alignItems="center" justifyContent="space-between">
//           <Grid>
//             <Typography variant="h5">Income Overview</Typography>
//           </Grid>
//           <Grid />
//         </Grid>
//         <MainCard sx={{ mt: 2 }} content={false}>
//           <Box sx={{ p: 3, pb: 0 }}>
//             <Stack sx={{ gap: 2 }}>
//               <Typography variant="h6" color="text.secondary">
//                 This Week Statistics
//               </Typography>
//               <Typography variant="h3">$7,650</Typography>
//             </Stack>
//           </Box>
//           <MonthlyBarChart />
//         </MainCard>
//       </Grid>
//       {/* row 3 */}
//       <Grid size={{ xs: 12, md: 7, lg: 8 }}>
//         <Grid container alignItems="center" justifyContent="space-between">
//           <Grid>
//             <Typography variant="h5">Recent Orders</Typography>
//           </Grid>
//           <Grid />
//         </Grid>
//         <MainCard sx={{ mt: 2 }} content={false}>
//           <OrdersTable />
//         </MainCard>
//       </Grid>
//       <Grid size={{ xs: 12, md: 5, lg: 4 }}>
//         <Grid container alignItems="center" justifyContent="space-between">
//           <Grid>
//             <Typography variant="h5">Analytics Report</Typography>
//           </Grid>
//           <Grid />
//         </Grid>
//         <MainCard sx={{ mt: 2 }} content={false}>
//           <List sx={{ p: 0, '& .MuiListItemButton-root': { py: 2 } }}>
//             <ListItemButton divider>
//               <ListItemText primary="Company Finance Growth" />
//               <Typography variant="h5">+45.14%</Typography>
//             </ListItemButton>
//             <ListItemButton divider>
//               <ListItemText primary="Company Expenses Ratio" />
//               <Typography variant="h5">0.58%</Typography>
//             </ListItemButton>
//             <ListItemButton>
//               <ListItemText primary="Business Risk Cases" />
//               <Typography variant="h5">Low</Typography>
//             </ListItemButton>
//           </List>
//           <ReportAreaChart />
//         </MainCard>
//       </Grid>
//       {/* row 4 */}
//       <Grid size={{ xs: 12, md: 7, lg: 8 }}>
//         <SaleReportCard />
//       </Grid>
//       <Grid size={{ xs: 12, md: 5, lg: 4 }}>
//         <Grid container alignItems="center" justifyContent="space-between">
//           <Grid>
//             <Typography variant="h5">Transaction History</Typography>
//           </Grid>
//           <Grid />
//         </Grid>
//         <MainCard sx={{ mt: 2 }} content={false}>
//           <List
//             component="nav"
//             sx={{
//               px: 0,
//               py: 0,
//               '& .MuiListItemButton-root': {
//                 py: 1.5,
//                 px: 2,
//                 '& .MuiAvatar-root': avatarSX,
//                 '& .MuiListItemSecondaryAction-root': { ...actionSX, position: 'relative' }
//               }
//             }}
//           >
//             <ListItem
//               component={ListItemButton}
//               divider
//               secondaryAction={
//                 <Stack sx={{ alignItems: 'flex-end' }}>
//                   <Typography variant="subtitle1" noWrap>
//                     + $1,430
//                   </Typography>
//                   <Typography variant="h6" color="secondary" noWrap>
//                     78%
//                   </Typography>
//                 </Stack>
//               }
//             >
//               <ListItemAvatar>
//                 <Avatar sx={{ color: 'success.main', bgcolor: 'success.lighter' }}>
//                   <GiftOutlined />
//                 </Avatar>
//               </ListItemAvatar>
//               <ListItemText primary={<Typography variant="subtitle1">Order #002434</Typography>} secondary="Today, 2:00 AM" />
//             </ListItem>
//             <ListItem
//               component={ListItemButton}
//               divider
//               secondaryAction={
//                 <Stack sx={{ alignItems: 'flex-end' }}>
//                   <Typography variant="subtitle1" noWrap>
//                     + $302
//                   </Typography>
//                   <Typography variant="h6" color="secondary" noWrap>
//                     8%
//                   </Typography>
//                 </Stack>
//               }
//             >
//               <ListItemAvatar>
//                 <Avatar sx={{ color: 'primary.main', bgcolor: 'primary.lighter' }}>
//                   <MessageOutlined />
//                 </Avatar>
//               </ListItemAvatar>
//               <ListItemText primary={<Typography variant="subtitle1">Order #984947</Typography>} secondary="5 August, 1:45 PM" />
//             </ListItem>
//             <ListItem
//               component={ListItemButton}
//               secondaryAction={
//                 <Stack sx={{ alignItems: 'flex-end' }}>
//                   <Typography variant="subtitle1" noWrap>
//                     + $682
//                   </Typography>
//                   <Typography variant="h6" color="secondary" noWrap>
//                     16%
//                   </Typography>
//                 </Stack>
//               }
//             >
//               <ListItemAvatar>
//                 <Avatar sx={{ color: 'error.main', bgcolor: 'error.lighter' }}>
//                   <SettingOutlined />
//                 </Avatar>
//               </ListItemAvatar>
//               <ListItemText primary={<Typography variant="subtitle1">Order #988784</Typography>} secondary="7 hours ago" />
//             </ListItem>
//           </List>
//         </MainCard>
//         <MainCard sx={{ mt: 2 }}>
//           <Stack sx={{ gap: 3 }}>
//             <Grid container justifyContent="space-between" alignItems="center">
//               <Grid>
//                 <Stack>
//                   <Typography variant="h5" noWrap>
//                     Help & Support Chat
//                   </Typography>
//                   <Typography variant="caption" color="secondary" noWrap>
//                     Typical replay within 5 min
//                   </Typography>
//                 </Stack>
//               </Grid>
//               <Grid>
//                 <AvatarGroup sx={{ '& .MuiAvatar-root': { width: 32, height: 32 } }}>
//                   <Avatar alt="Remy Sharp" src={avatar1} />
//                   <Avatar alt="Travis Howard" src={avatar2} />
//                   <Avatar alt="Cindy Baker" src={avatar3} />
//                   <Avatar alt="Agnes Walker" src={avatar4} />
//                 </AvatarGroup>
//               </Grid>
//             </Grid>
//             <Button size="small" variant="contained" sx={{ textTransform: 'capitalize' }}>
//               Need Help?
//             </Button>
//           </Stack>
//         </MainCard>
//       </Grid>
//     </Grid>
//   );
// }



import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

// project imports
import MainCard from 'components/MainCard';
import MonthlyBarChart from 'sections/dashboard/default/MonthlyBarChart';
import ReportAreaChart from 'sections/dashboard/default/ReportAreaChart';
import SaleReportCard from 'sections/dashboard/default/SaleReportCard';
import OrdersTable from 'sections/dashboard/default/OrdersTable';

// icons
import GiftOutlined from '@ant-design/icons/GiftOutlined';
import MessageOutlined from '@ant-design/icons/MessageOutlined';
import SettingOutlined from '@ant-design/icons/SettingOutlined';

// If you don't have lucide-react icons, use Material-UI icons instead
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import ScheduleIcon from '@mui/icons-material/Schedule';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

// chart.js
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

// assets
import avatar1 from 'assets/images/users/avatar-1.png';
import avatar2 from 'assets/images/users/avatar-2.png';
import avatar3 from 'assets/images/users/avatar-3.png';
import avatar4 from 'assets/images/users/avatar-4.png';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

// avatar style
const avatarSX = {
  width: 36,
  height: 36,
  fontSize: '1rem'
};

// action style
const actionSX = {
  mt: 0.75,
  ml: 1,
  top: 'auto',
  right: 'auto',
  alignSelf: 'flex-start',
  transform: 'none'
};

// ==============================|| DASHBOARD - DEFAULT ||============================== //

export default function DashboardDefault() {
  // Mock data since we don't have the context - replace this with your actual context
  const mockState = {
    workflows: [
      { id: 1, name: 'Workflow 1', status: 'active', steps: ['step1', 'step2'] },
      { id: 2, name: 'Workflow 2', status: 'inactive', steps: ['step1'] },
      { id: 3, name: 'Workflow 3', status: 'active', steps: ['step1', 'step2', 'step3'] }
    ],
    jobs: [
      { id: 1, status: 'pending', department: 'HR' },
      { id: 2, status: 'approved', department: 'IT' },
      { id: 3, status: 'pending', department: 'Finance' },
      { id: 4, status: 'approved', department: 'HR' },
      { id: 5, status: 'approved', department: 'IT' },
      { id: 6, status: 'pending', department: 'Operations' }
    ]
  };

  // If you have the actual context, uncomment this:
  // const { state } = useAppContext();
  const state = mockState; // Replace with your actual context

  const getTotalSteps = () => {
    return state.workflows.reduce((total, workflow) => total + workflow.steps.length, 0);
  };

  const getPendingSteps = () => {
    return state.jobs.filter(job => job.status === 'pending').length;
  };

  const getCompletedSteps = () => {
    return state.jobs.filter(job => job.status === 'approved').length;
  };

  const stats = [
    {
      title: 'Total Jobs Created',
      value: state.workflows.length,
      icon: AccountTreeIcon,
      color: '#1976d2', // primary blue
      bgColor: '#e3f2fd'
    },
    {
      title: 'Sent for Approval',
      value: state.workflows.filter(w => w.status === 'active').length,
      icon: PlayArrowIcon,
      color: '#2e7d32', // green
      bgColor: '#e8f5e8'
    },
    {
      title: 'Approved Jobs',
      value: getPendingSteps(),
      icon: ScheduleIcon,
      color: '#ed6c02', // orange/warning
      bgColor: '#fff3e0'
    },
    {
      title: 'Rejected Jobs',
      value: getCompletedSteps(),
      icon: CheckCircleIcon,
      color: '#2e7d32', // success green
      bgColor: '#e8f5e8'
    }
  ];

  const StatCard = ({ stat }) => {
    const IconComponent = stat.icon;
    return (
      <Card 
        sx={{ 
          borderRadius: 2,
          boxShadow: 2,
          transition: 'box-shadow 0.3s',
          '&:hover': {
            boxShadow: 4
          }
        }}
      >
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                {stat.title}
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 'bold', mt: 1, color: 'text.primary' }}>
                {stat.value}
              </Typography>
            </Box>
            <Box 
              sx={{ 
                p: 1.5, 
                borderRadius: 2,
                backgroundColor: stat.bgColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <IconComponent sx={{ color: stat.color, fontSize: 24 }} />
            </Box>
          </Box>
        </CardContent>
      </Card>
    );
  };

  // Charts Section Functions
  const getDepartmentJobsData = () => {
    const departmentCounts = {};
    
    state.jobs.forEach(job => {
      departmentCounts[job.department] = (departmentCounts[job.department] || 0) + 1;
    });

    return {
      labels: Object.keys(departmentCounts),
      datasets: [
        {
          data: Object.values(departmentCounts),
          backgroundColor: [
            '#1976d2', // primary
            '#2e7d32', // secondary
            '#ed6c02', // warning
            '#d32f2f', // error
            '#7b1fa2', // purple
          ],
          borderWidth: 0,
        },
      ],
    };
  };

  const getJobsOverviewData = () => {
    const last7Days = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      last7Days.push(date.toLocaleDateString('en-US', { weekday: 'short' }));
    }

    const jobCounts = last7Days.map(() => Math.floor(Math.random() * 10) + 1);

    return {
      labels: last7Days,
      datasets: [
        {
          label: 'Jobs',
          data: jobCounts,
          backgroundColor: '#1976d2',
          borderColor: '#1565c0',
          borderWidth: 1,
        },
      ],
    };
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom'
      },
      title: {
        display: false,
      },
    },
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  const ChartsSection = () => (
    <Grid container spacing={2.75}>
      <Grid size={{ xs: 12, md: 6 }}>
        <MainCard>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Jobs by Department
          </Typography>
          <Box sx={{ height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {state.jobs.length > 0 ? (
              <Pie data={getDepartmentJobsData()} options={pieOptions} />
            ) : (
              <Typography color="text.secondary">No data available</Typography>
            )}
          </Box>
        </MainCard>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <MainCard>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Jobs Overview by Day
          </Typography>
          <Box sx={{ height: 320 }}>
            <Bar data={getJobsOverviewData()} options={barOptions} />
          </Box>
        </MainCard>
      </Grid>
    </Grid>
  );

  return (
    <Grid container rowSpacing={4.5} columnSpacing={2.75}>
      {/* row 1 */}
      <Grid sx={{ mb: -2.25 }} size={12}>
        <Typography variant="h5">Dashboard</Typography>
      </Grid>
      
      {/* New Stats Cards */}
      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <StatCard stat={stats[0]} />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <StatCard stat={stats[1]} />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <StatCard stat={stats[2]} />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <StatCard stat={stats[3]} />
      </Grid>

      <Grid sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} size={{ md: 8 }} />
      
      {/* row 2 - Charts Section */}
      <Grid size={{ xs: 12 }}>
        <ChartsSection />
      </Grid>
      
      {/* row 3 */}
      {/* <Grid size={{ xs: 12, md: 7, lg: 8 }}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid>
            <Typography variant="h5">Recent Orders</Typography>
          </Grid>
          <Grid />
        </Grid>
        <MainCard sx={{ mt: 2 }} content={false}>
          <OrdersTable />
        </MainCard>
      </Grid> */}
      {/* <Grid size={{ xs: 12, md: 5, lg: 4 }}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid>
            <Typography variant="h5">Analytics Report</Typography>
          </Grid>
          <Grid />
        </Grid>
        <MainCard sx={{ mt: 2 }} content={false}>
          <List sx={{ p: 0, '& .MuiListItemButton-root': { py: 2 } }}>
            <ListItemButton divider>
              <ListItemText primary="Company Finance Growth" />
              <Typography variant="h5">+45.14%</Typography>
            </ListItemButton>
            <ListItemButton divider>
              <ListItemText primary="Company Expenses Ratio" />
              <Typography variant="h5">0.58%</Typography>
            </ListItemButton>
            <ListItemButton>
              <ListItemText primary="Business Risk Cases" />
              <Typography variant="h5">Low</Typography>
            </ListItemButton>
          </List>
          <ReportAreaChart />
        </MainCard>
      </Grid> */}
      
      {/* row 4 */}
      {/* <Grid size={{ xs: 12, md: 7, lg: 8 }}>
        <SaleReportCard />
      </Grid> */}
      {/* <Grid size={{ xs: 12, md: 5, lg: 4 }}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid>
            <Typography variant="h5">Transaction History</Typography>
          </Grid>
          <Grid />
        </Grid>
        <MainCard sx={{ mt: 2 }} content={false}>
          <List
            component="nav"
            sx={{
              px: 0,
              py: 0,
              '& .MuiListItemButton-root': {
                py: 1.5,
                px: 2,
                '& .MuiAvatar-root': avatarSX,
                '& .MuiListItemSecondaryAction-root': { ...actionSX, position: 'relative' }
              }
            }}
          >
            <ListItem
              component={ListItemButton}
              divider
              secondaryAction={
                <Stack sx={{ alignItems: 'flex-end' }}>
                  <Typography variant="subtitle1" noWrap>
                    + $1,430
                  </Typography>
                  <Typography variant="h6" color="secondary" noWrap>
                    78%
                  </Typography>
                </Stack>
              }
            >
              <ListItemAvatar>
                <Avatar sx={{ color: 'success.main', bgcolor: 'success.lighter' }}>
                  <GiftOutlined />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary={<Typography variant="subtitle1">Order #002434</Typography>} secondary="Today, 2:00 AM" />
            </ListItem>
            <ListItem
              component={ListItemButton}
              divider
              secondaryAction={
                <Stack sx={{ alignItems: 'flex-end' }}>
                  <Typography variant="subtitle1" noWrap>
                    + $302
                  </Typography>
                  <Typography variant="h6" color="secondary" noWrap>
                    8%
                  </Typography>
                </Stack>
              }
            >
              <ListItemAvatar>
                <Avatar sx={{ color: 'primary.main', bgcolor: 'primary.lighter' }}>
                  <MessageOutlined />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary={<Typography variant="subtitle1">Order #984947</Typography>} secondary="5 August, 1:45 PM" />
            </ListItem>
            <ListItem
              component={ListItemButton}
              secondaryAction={
                <Stack sx={{ alignItems: 'flex-end' }}>
                  <Typography variant="subtitle1" noWrap>
                    + $682
                  </Typography>
                  <Typography variant="h6" color="secondary" noWrap>
                    16%
                  </Typography>
                </Stack>
              }
            >
              <ListItemAvatar>
                <Avatar sx={{ color: 'error.main', bgcolor: 'error.lighter' }}>
                  <SettingOutlined />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary={<Typography variant="subtitle1">Order #988784</Typography>} secondary="7 hours ago" />
            </ListItem>
          </List>
        </MainCard>
        <MainCard sx={{ mt: 2 }}>
          <Stack sx={{ gap: 3 }}>
            <Grid container justifyContent="space-between" alignItems="center">
              <Grid>
                <Stack>
                  <Typography variant="h5" noWrap>
                    Help & Support Chat
                  </Typography>
                  <Typography variant="caption" color="secondary" noWrap>
                    Typical replay within 5 min
                  </Typography>
                </Stack>
              </Grid>
              <Grid>
                <AvatarGroup sx={{ '& .MuiAvatar-root': { width: 32, height: 32 } }}>
                  <Avatar alt="Remy Sharp" src={avatar1} />
                  <Avatar alt="Travis Howard" src={avatar2} />
                  <Avatar alt="Cindy Baker" src={avatar3} />
                  <Avatar alt="Agnes Walker" src={avatar4} />
                </AvatarGroup>
              </Grid>
            </Grid>
            <Button size="small" variant="contained" sx={{ textTransform: 'capitalize' }}>
              Need Help?
            </Button>
          </Stack>
        </MainCard>
      </Grid> */}
    </Grid>
  );
}