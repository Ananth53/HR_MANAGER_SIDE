// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';

// ==============================|| AUTH BLUR BACK IMAGE ||============================== //

export default function AuthBackground() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        position: 'fixed',
        zIndex: -1,
        width: '100%',
        height: '100vh',
        top: 0,
        left: 0,
        overflow: 'hidden',
        '&::after': {
          content: '""',
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: `linear-gradient(135deg, ${theme.palette.primary.main}55, ${theme.palette.secondary.main}33)`,
          backdropFilter: 'blur(20px)',
          zIndex: 1
        }
      }}
    >
      <Box
        component="img"
        src="https://yakkaytech.com/wp-content/uploads/2024/04/apple-touch-icon.png"
        alt="Background"
        sx={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.3,
          filter: 'blur(18px) saturate(1.5)',
          transform: 'scale(1.1)'
        }}
      />
    </Box>
  );
}

// // material-ui
// import { useTheme } from '@mui/material/styles';
// import Box from '@mui/material/Box';

// // ==============================|| PROFESSIONAL AUTH BACKGROUND ||==============================

// export default function AuthBackground() {
//   const theme = useTheme();
  
//   return (
//     <Box
//       sx={{
//         position: 'absolute',
//         top: 0,
//         left: 0,
//         width: '100%',
//         height: '100%',
//         zIndex: -1,
//         overflow: 'hidden',
//         backgroundColor: theme.palette.background.default
//       }}
//     >
//       {/* Clean Linear Gradient Overlay */}
//       <Box
//         sx={{
//           position: 'absolute',
//           top: 0,
//           left: 0,
//           width: '100%',
//           height: '100%',
//           background: `linear-gradient(135deg, 
//             ${theme.palette.primary.main}08 0%, 
//             ${theme.palette.background.default} 40%,
//             ${theme.palette.background.default} 60%,
//             ${theme.palette.secondary.main}05 100%
//           )`
//         }}
//       />
      
//       {/* Apple Logo - Primary Position */}
//       <Box
//         sx={{
//           position: 'absolute',
//           top: '15%',
//           right: '12%',
//           width: '200px',
//           height: '200px',
//           opacity: 0.04,
//           backgroundImage: 'url(https://yakkaytech.com/wp-content/uploads/2024/04/apple-touch-icon.png)',
//           backgroundSize: 'contain',
//           backgroundRepeat: 'no-repeat',
//           backgroundPosition: 'center'
//         }}
//       />
      
//       {/* Apple Logo - Secondary Position */}
//       <Box
//         sx={{
//           position: 'absolute',
//           bottom: '20%',
//           left: '8%',
//           width: '120px',
//           height: '120px',
//           opacity: 0.025,
//           backgroundImage: 'url(https://yakkaytech.com/wp-content/uploads/2024/04/apple-touch-icon.png)',
//           backgroundSize: 'contain',
//           backgroundRepeat: 'no-repeat',
//           backgroundPosition: 'center'
//         }}
//       />
      
//       {/* Clean Geometric Squares */}
//       <Box
//         sx={{
//           position: 'absolute',
//           top: '25%',
//           left: '15%',
//           width: '80px',
//           height: '80px',
//           backgroundColor: theme.palette.primary.main,
//           opacity: 0.02,
//           borderRadius: '4px'
//         }}
//       />
      
//       <Box
//         sx={{
//           position: 'absolute',
//           top: '55%',
//           right: '25%',
//           width: '60px',
//           height: '60px',
//           backgroundColor: theme.palette.secondary.main,
//           opacity: 0.025,
//           borderRadius: '6px'
//         }}
//       />
      
//       <Box
//         sx={{
//           position: 'absolute',
//           bottom: '35%',
//           right: '15%',
//           width: '40px',
//           height: '40px',
//           backgroundColor: theme.palette.primary.light,
//           opacity: 0.03,
//           borderRadius: '2px'
//         }}
//       />
      
//       {/* Minimal Line Elements */}
//       <Box
//         sx={{
//           position: 'absolute',
//           top: '40%',
//           left: '20%',
//           width: '150px',
//           height: '1px',
//           backgroundColor: theme.palette.primary.main,
//           opacity: 0.08
//         }}
//       />
      
//       <Box
//         sx={{
//           position: 'absolute',
//           top: '65%',
//           right: '30%',
//           width: '100px',
//           height: '1px',
//           backgroundColor: theme.palette.secondary.main,
//           opacity: 0.06
//         }}
//       />
      
//       {/* Subtle Dot Grid - Very Minimal */}
//       <Box
//         sx={{
//           position: 'absolute',
//           top: 0,
//           left: 0,
//           width: '100%',
//           height: '100%',
//           opacity: 0.015,
//           backgroundImage: `
//             radial-gradient(circle at 2px 2px, ${theme.palette.text.primary} 0.5px, transparent 0)
//           `,
//           backgroundSize: '60px 60px'
//         }}
//       />
      
//       {/* Corner Accent - Top Left */}
//       <Box
//         sx={{
//           position: 'absolute',
//           top: 0,
//           left: 0,
//           width: '200px',
//           height: '200px',
//           background: `linear-gradient(135deg, ${theme.palette.primary.main}04, transparent 70%)`,
//           borderRadius: '0 0 100% 0'
//         }}
//       />
      
//       {/* Corner Accent - Bottom Right */}
//       <Box
//         sx={{
//           position: 'absolute',
//           bottom: 0,
//           right: 0,
//           width: '250px',
//           height: '250px',
//           background: `linear-gradient(315deg, ${theme.palette.secondary.main}03, transparent 60%)`,
//           borderRadius: '100% 0 0 0'
//         }}
//       />
//     </Box>
//   );
// }