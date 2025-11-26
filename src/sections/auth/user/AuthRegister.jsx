// import { useEffect, useState } from 'react';
// import { Link as RouterLink, useSearchParams } from 'react-router-dom';

// // material-ui
// import Button from '@mui/material/Button';
// import FormControl from '@mui/material/FormControl';
// import FormHelperText from '@mui/material/FormHelperText';
// import Grid from '@mui/material/Grid';
// import Link from '@mui/material/Link';
// import InputAdornment from '@mui/material/InputAdornment';
// import InputLabel from '@mui/material/InputLabel';
// import OutlinedInput from '@mui/material/OutlinedInput';
// import Stack from '@mui/material/Stack';
// import Typography from '@mui/material/Typography';
// import Box from '@mui/material/Box';
// import Select from '@mui/material/Select';
// import MenuItem from '@mui/material/MenuItem';

// // third-party
// import * as Yup from 'yup';
// import { Formik } from 'formik';

// // project imports
// import IconButton from 'components/@extended/IconButton';
// import AnimateButton from 'components/@extended/AnimateButton';

// import { strengthColor, strengthIndicator } from 'utils/password-strength';

// // assets
// import EyeOutlined from '@ant-design/icons/EyeOutlined';
// import EyeInvisibleOutlined from '@ant-design/icons/EyeInvisibleOutlined';

// // services
// import { registerUser } from 'services/authApi';

// // ============================|| JWT - REGISTER ||============================ //

// export default function AuthRegister() {
//   const [level, setLevel] = useState();
//   const [showPassword, setShowPassword] = useState(false);
  
//   const handleClickShowPassword = () => {
//     setShowPassword(!showPassword);
//   };

//   const handleMouseDownPassword = (event) => {
//     event.preventDefault();
//   };

//   const changePassword = (value) => {
//     const temp = strengthIndicator(value);
//     setLevel(strengthColor(temp));
//   };

//   const [searchParams] = useSearchParams();
//   const auth = searchParams.get('auth'); // get auth and set route based on that

//   useEffect(() => {
//     changePassword('');
//   }, []);

//   return (
//     <>
//       <Formik
//         initialValues={{
//           firstname: '',
//           lastname: '',
//           email: '',
//           phone: '',
//           gender: '',
//           yoe: '',
//           password: '',
//           submit: null
//         }}
//         validationSchema={Yup.object().shape({
//           firstname: Yup.string().max(255).required('First Name is required'),
//           lastname: Yup.string().max(255).required('Last Name is required'),
//           email: Yup.string().email('Must be a valid email').max(255).required('Email is required'),
//           phone: Yup.string()
//             .matches(/^[0-9+\-\s()]+$/, 'Phone number is not valid')
//             .min(10, 'Phone number must be at least 10 digits')
//             .max(15, 'Phone number must be less than 15 digits')
//             .required('Phone number is required'),
//           gender: Yup.string().required('Gender is required'),
//           yoe: Yup.number()
//             .min(0, 'Years of experience cannot be negative')
//             .max(50, 'Years of experience must be less than 50')
//             .required('Years of experience is required'),
//           password: Yup.string()
//             .required('Password is required')
//             .test('no-leading-trailing-whitespace', 'Password cannot start or end with spaces', (value) => value === value.trim())
//             .min(8, 'Password must be at least 8 characters')
//             .max(50, 'Password must be less than 50 characters')
//         })}
//         onSubmit={async (values, { setSubmitting, setErrors, resetForm }) => {
//           try {
//             const response = await registerUser(values);
//             console.log('Registration Success:', response);
//             resetForm();
//           } catch (err) {
//             console.error(err);
//             setErrors({ submit: err.message });
//           } finally {
//             setSubmitting(false);
//           }
//         }}
//       >
//         {({ errors, handleBlur, handleChange, touched, values, handleSubmit, setFieldValue }) => (
//           <form noValidate onSubmit={handleSubmit}>
//             <Grid container spacing={3}>
//               <Grid size={{ xs: 12, md: 6 }}>
//                 <Stack sx={{ gap: 1 }}>
//                   <InputLabel htmlFor="firstname-signup">First Name*</InputLabel>
//                   <OutlinedInput
//                     id="firstname-signup"
//                     type="text"
//                     value={values.firstname}
//                     name="firstname"
//                     onBlur={handleBlur}
//                     onChange={handleChange}
//                     placeholder="John"
//                     fullWidth
//                     error={Boolean(touched.firstname && errors.firstname)}
//                   />
//                 </Stack>
//                 {touched.firstname && errors.firstname && (
//                   <FormHelperText error id="helper-text-firstname-signup">
//                     {errors.firstname}
//                   </FormHelperText>
//                 )}
//               </Grid>
              
//               <Grid size={{ xs: 12, md: 6 }}>
//                 <Stack sx={{ gap: 1 }}>
//                   <InputLabel htmlFor="lastname-signup">Last Name*</InputLabel>
//                   <OutlinedInput
//                     fullWidth
//                     error={Boolean(touched.lastname && errors.lastname)}
//                     id="lastname-signup"
//                     type="text"
//                     value={values.lastname}
//                     name="lastname"
//                     onBlur={handleBlur}
//                     onChange={handleChange}
//                     placeholder="Doe"
//                   />
//                 </Stack>
//                 {touched.lastname && errors.lastname && (
//                   <FormHelperText error id="helper-text-lastname-signup">
//                     {errors.lastname}
//                   </FormHelperText>
//                 )}
//               </Grid>
              
//               <Grid size={12}>
//                 <Stack sx={{ gap: 1 }}>
//                   <InputLabel htmlFor="email-signup">Email Address*</InputLabel>
//                   <OutlinedInput
//                     fullWidth
//                     error={Boolean(touched.email && errors.email)}
//                     id="email-signup"
//                     type="email"
//                     value={values.email}
//                     name="email"
//                     onBlur={handleBlur}
//                     onChange={handleChange}
//                     placeholder="demo@company.com"
//                   />
//                 </Stack>
//                 {touched.email && errors.email && (
//                   <FormHelperText error id="helper-text-email-signup">
//                     {errors.email}
//                   </FormHelperText>
//                 )}
//               </Grid>
              
//               <Grid size={12}>
//                 <Stack sx={{ gap: 1 }}>
//                   <InputLabel htmlFor="phone-signup">Phone Number*</InputLabel>
//                   <OutlinedInput
//                     fullWidth
//                     error={Boolean(touched.phone && errors.phone)}
//                     id="phone-signup"
//                     type="tel"
//                     value={values.phone}
//                     name="phone"
//                     onBlur={handleBlur}
//                     onChange={handleChange}
//                     placeholder="+1 (555) 123-4567"
//                   />
//                 </Stack>
//                 {touched.phone && errors.phone && (
//                   <FormHelperText error id="helper-text-phone-signup">
//                     {errors.phone}
//                   </FormHelperText>
//                 )}
//               </Grid>
              
//               <Grid size={{ xs: 12, md: 6 }}>
//                 <Stack sx={{ gap: 1 }}>
//                   <InputLabel htmlFor="gender-signup">Gender*</InputLabel>
//                   <FormControl fullWidth error={Boolean(touched.gender && errors.gender)}>
//                     <Select
//                       id="gender-signup"
//                       value={values.gender}
//                       name="gender"
//                       onBlur={handleBlur}
//                       onChange={handleChange}
//                       displayEmpty
//                     >
//                       <MenuItem value="" disabled>
//                         Select Gender
//                       </MenuItem>
//                       <MenuItem value="male">Male</MenuItem>
//                       <MenuItem value="female">Female</MenuItem>
//                       <MenuItem value="other">Other</MenuItem>
//                       <MenuItem value="prefer-not-to-say">Prefer not to say</MenuItem>
//                     </Select>
//                   </FormControl>
//                 </Stack>
//                 {touched.gender && errors.gender && (
//                   <FormHelperText error id="helper-text-gender-signup">
//                     {errors.gender}
//                   </FormHelperText>
//                 )}
//               </Grid>
              
//               <Grid size={{ xs: 12, md: 6 }}>
//                 <Stack sx={{ gap: 1 }}>
//                   <InputLabel htmlFor="yoe-signup">Years of Experience*</InputLabel>
//                   <OutlinedInput
//                     fullWidth
//                     error={Boolean(touched.yoe && errors.yoe)}
//                     id="yoe-signup"
//                     type="number"
//                     value={values.yoe}
//                     name="yoe"
//                     onBlur={handleBlur}
//                     onChange={handleChange}
//                     placeholder="5"
//                     inputProps={{ min: 0, max: 50 }}
//                   />
//                 </Stack>
//                 {touched.yoe && errors.yoe && (
//                   <FormHelperText error id="helper-text-yoe-signup">
//                     {errors.yoe}
//                   </FormHelperText>
//                 )}
//               </Grid>
              
//               <Grid size={12}>
//                 <Stack sx={{ gap: 1 }}>
//                   <InputLabel htmlFor="password-signup">Password*</InputLabel>
//                   <OutlinedInput
//                     fullWidth
//                     error={Boolean(touched.password && errors.password)}
//                     id="password-signup"
//                     type={showPassword ? 'text' : 'password'}
//                     value={values.password}
//                     name="password"
//                     onBlur={handleBlur}
//                     onChange={(e) => {
//                       handleChange(e);
//                       changePassword(e.target.value);
//                     }}
//                     endAdornment={
//                       <InputAdornment position="end">
//                         <IconButton
//                           aria-label="toggle password visibility"
//                           onClick={handleClickShowPassword}
//                           onMouseDown={handleMouseDownPassword}
//                           edge="end"
//                           color="secondary"
//                         >
//                           {showPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />}
//                         </IconButton>
//                       </InputAdornment>
//                     }
//                     placeholder="Enter your password"
//                   />
//                 </Stack>
//                 {touched.password && errors.password && (
//                   <FormHelperText error id="helper-text-password-signup">
//                     {errors.password}
//                   </FormHelperText>
//                 )}
//                 <FormControl fullWidth sx={{ mt: 2 }}>
//                   <Grid container spacing={2} alignItems="center">
//                     <Grid>
//                       <Box sx={{ bgcolor: level?.color, width: 85, height: 8, borderRadius: '7px' }} />
//                     </Grid>
//                     <Grid>
//                       <Typography variant="subtitle1" fontSize="0.75rem">
//                         {level?.label}
//                       </Typography>
//                     </Grid>
//                   </Grid>
//                 </FormControl>
//               </Grid>
              
//               <Grid size={12}>
//                 <Typography variant="body2">
//                   By Signing up, you agree to our &nbsp;
//                   <Link variant="subtitle2" component={RouterLink} to="#">
//                     Terms of Service
//                   </Link>
//                   &nbsp; and &nbsp;
//                   <Link variant="subtitle2" component={RouterLink} to="#">
//                     Privacy Policy
//                   </Link>
//                 </Typography>
//               </Grid>
              
//               {errors.submit && (
//                 <Grid size={12}>
//                   <FormHelperText error>{errors.submit}</FormHelperText>
//                 </Grid>
//               )}
              
//               <Grid size={12}>
//                 <AnimateButton>
//                   <Button
//                     type="submit"
//                     fullWidth
//                     size="large"
//                     variant="contained"
//                     sx={{
//                       background: 'linear-gradient(90deg, #43A047 0%, #2196F3 100%)',
//                       color: '#fff',
//                       '&:hover': {
//                         background: 'linear-gradient(90deg, #388E3C 0%, #1976D2 100%)'
//                       }
//                     }}
//                   >
//                     Create Account
//                   </Button>
//                 </AnimateButton>
//               </Grid>
//             </Grid>
//           </form>
//         )}
//       </Formik>
//     </>
//   );
// }


import { useEffect, useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

// material-ui
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import InputAdornment from '@mui/material/InputAdornment';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// third-party
import * as Yup from 'yup';
import { Formik } from 'formik';

// project imports
import IconButton from 'components/@extended/IconButton';
import AnimateButton from 'components/@extended/AnimateButton';

import { strengthColor, strengthIndicator } from 'utils/password-strength';

// assets
import EyeOutlined from '@ant-design/icons/EyeOutlined';
import EyeInvisibleOutlined from '@ant-design/icons/EyeInvisibleOutlined';

// services
import { registerOrganisationWithAdmin } from 'services/authApi';

export default function AuthRegister() {
  const [level, setLevel] = useState();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleClickShowPassword = () => setShowPassword(!showPassword);
  const handleClickShowConfirmPassword = () => setShowConfirmPassword(!showConfirmPassword);
  const handleMouseDownPassword = (event) => event.preventDefault();

  const changePassword = (value) => {
    const temp = strengthIndicator(value);
    setLevel(strengthColor(temp));
  };

  useEffect(() => {
    changePassword('');
  }, []);

  return (
    <Grid container justifyContent="center">
      <Grid item xs={12} md={10} lg={8}>
        <Formik
          initialValues={{
            organizationName: '',
            organizationEmail: '',
            adminName: '',
            password: '',
            confirmPassword: '',
            submit: null
          }}
          validationSchema={Yup.object().shape({
            organizationName: Yup.string().max(255).required('Organization Name is required'),
            organizationEmail: Yup.string().email('Must be a valid email').max(255).required('Organization Email is required'),
            adminName: Yup.string().max(255).required('Admin Name is required'),
            password: Yup.string()
              .required('Password is required')
              .test('no-leading-trailing-whitespace', 'Password cannot start or end with spaces', (value) => value === value.trim())
              .max(10, 'Password must be less than 10 characters'),
            confirmPassword: Yup.string()
              .oneOf([Yup.ref('password'), null], 'Passwords must match')
              .required('Confirm Password is required')
          })}
         onSubmit={async (values, { setSubmitting, setErrors, resetForm }) => {
  try {
    const response = await registerOrganisationWithAdmin({
      organisationName: values.organizationName,
      adminName: values.adminName,
      email: values.organizationEmail,
      password: values.password
    });
    
    // If we get here, registration was successful
    console.log('Registration Success:', response);
    resetForm();
    
    // Redirect to login page after successful registration
    navigate('/login', { 
      state: { 
        message: 'Registration successful! Please login with your credentials.',
        email: values.organizationEmail
      } 
    });
  } catch (err) {
    console.error('Registration error:', err);
    // Use the error message from the API if available
    setErrors({ submit: err.message });
  } finally {
    setSubmitting(false);
  }
}}
        >
          {({ errors, handleBlur, handleChange, touched, values, handleSubmit, isSubmitting }) => (
            <form noValidate onSubmit={handleSubmit}>
              <Grid container spacing={3}>
                {/* Organization Name */}
                <Grid item xs={12}>
                  <Stack sx={{ gap: 1 }}>
                    <InputLabel htmlFor="organizationName">Organization Name*</InputLabel>
                    <OutlinedInput
                      fullWidth
                      id="organizationName"
                      value={values.organizationName}
                      name="organizationName"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      placeholder="Demo Inc."
                      error={Boolean(touched.organizationName && errors.organizationName)}
                    />
                  </Stack>
                  {touched.organizationName && errors.organizationName && (
                    <FormHelperText error>{errors.organizationName}</FormHelperText>
                  )}
                </Grid>

                {/* Organization Email */}
                <Grid item xs={12}>
                  <Stack sx={{ gap: 1 }}>
                    <InputLabel htmlFor="organizationEmail">Organization Email*</InputLabel>
                    <OutlinedInput
                      fullWidth
                      id="organizationEmail"
                      type="email"
                      value={values.organizationEmail}
                      name="organizationEmail"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      placeholder="contact@demo.com"
                      error={Boolean(touched.organizationEmail && errors.organizationEmail)}
                    />
                  </Stack>
                  {touched.organizationEmail && errors.organizationEmail && (
                    <FormHelperText error>{errors.organizationEmail}</FormHelperText>
                  )}
                </Grid>

                {/* Admin Name */}
                <Grid item xs={12}>
                  <Stack sx={{ gap: 1 }}>
                    <InputLabel htmlFor="adminName">Admin Name*</InputLabel>
                    <OutlinedInput
                      fullWidth
                      id="adminName"
                      value={values.adminName}
                      name="adminName"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      placeholder="John Doe"
                      error={Boolean(touched.adminName && errors.adminName)}
                    />
                  </Stack>
                  {touched.adminName && errors.adminName && (
                    <FormHelperText error>{errors.adminName}</FormHelperText>
                  )}
                </Grid>

                {/* Password */}
                <Grid item xs={12}>
                  <Stack sx={{ gap: 1 }}>
                    <InputLabel htmlFor="password">Password*</InputLabel>
                    <OutlinedInput
                      fullWidth
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={values.password}
                      name="password"
                      onBlur={handleBlur}
                      onChange={(e) => {
                        handleChange(e);
                        changePassword(e.target.value);
                      }}
                      placeholder="******"
                      endAdornment={
                        <InputAdornment position="end">
                          <IconButton
                            aria-label="toggle password visibility"
                            onClick={handleClickShowPassword}
                            onMouseDown={handleMouseDownPassword}
                            edge="end"
                            color="secondary"
                          >
                            {showPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                          </IconButton>
                        </InputAdornment>
                      }
                      error={Boolean(touched.password && errors.password)}
                    />
                  </Stack>
                  {touched.password && errors.password && (
                    <FormHelperText error>{errors.password}</FormHelperText>
                  )}
                  <FormControl fullWidth sx={{ mt: 2 }}>
                    <Grid container spacing={2} alignItems="center">
                      <Grid item>
                        <Box sx={{ bgcolor: level?.color, width: 85, height: 8, borderRadius: '7px' }} />
                      </Grid>
                      <Grid item>
                        <Typography variant="subtitle1" fontSize="0.75rem">
                          {level?.label}
                        </Typography>
                      </Grid>
                    </Grid>
                  </FormControl>
                </Grid>

                {/* Confirm Password */}
                <Grid item xs={12}>
                  <Stack sx={{ gap: 1 }}>
                    <InputLabel htmlFor="confirmPassword">Confirm Password*</InputLabel>
                    <OutlinedInput
                      fullWidth
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={values.confirmPassword}
                      name="confirmPassword"
                      onBlur={handleBlur}
                      onChange={handleChange}
                      placeholder="******"
                      endAdornment={
                        <InputAdornment position="end">
                          <IconButton
                            aria-label="toggle password visibility"
                            onClick={handleClickShowConfirmPassword}
                            onMouseDown={handleMouseDownPassword}
                            edge="end"
                            color="secondary"
                          >
                            {showConfirmPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                          </IconButton>
                        </InputAdornment>
                      }
                      error={Boolean(touched.confirmPassword && errors.confirmPassword)}
                    />
                  </Stack>
                  {touched.confirmPassword && errors.confirmPassword && (
                    <FormHelperText error>{errors.confirmPassword}</FormHelperText>
                  )}
                </Grid>

                {/* Terms */}
                <Grid item xs={12}>
                  <Typography variant="body2">
                    By Signing up, you agree to our &nbsp;
                    <Link variant="subtitle2" component={RouterLink} to="#">
                      Terms of Service
                    </Link>
                    &nbsp; and &nbsp;
                    <Link variant="subtitle2" component={RouterLink} to="#">
                      Privacy Policy
                    </Link>
                  </Typography>
                </Grid>

                {errors.submit && (
                  <Grid item xs={12}>
                    <FormHelperText error>{errors.submit}</FormHelperText>
                  </Grid>
                )}

                {/* Submit Button */}
                <Grid item xs={12}>
                  <AnimateButton>
                    <Button
                      type="submit"
                      fullWidth
                      size="large"
                      variant="contained"
                      disabled={isSubmitting}
                      sx={{
                        background: 'linear-gradient(90deg, #43A047 0%, #2196F3 100%)',
                        color: '#fff',
                        '&:hover': {
                          background: 'linear-gradient(90deg, #388E3C 0%, #1976D2 100%)'
                        }
                      }}
                    >
                      {isSubmitting ? 'Creating Account...' : 'Create Account'}
                    </Button>
                  </AnimateButton>
                </Grid>
              </Grid>
            </form>
          )}
        </Formik>
      </Grid>
    </Grid>
  );
}