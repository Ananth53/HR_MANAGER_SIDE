import React, { useState, useMemo } from 'react';
import {
  Box,
  Card,
  CardContent,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery,
  useTheme
} from '@mui/material';
import { ROLES_DATA } from '../../../utils/constants';
import SearchBar from 'components/SearchBar';

export default function RolesTab({ members }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [searchTerm, setSearchTerm] = useState('');

  // Dynamically update role user counts
  const updatedRoles = useMemo(() => {
    return ROLES_DATA.map((role) => {
      const userCount = members.filter(
        (member) => member.role.toLowerCase() === role.role.toLowerCase()
      ).length;
      return { ...role, users: userCount };
    });
  }, [members]);

  const filteredRoles = updatedRoles.filter(
    (role) =>
      role.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      role.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const MobileRoleCard = ({ role }) => (
    <Card sx={{ mb: 2, boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}>
      <CardContent sx={{ p: 3 }}>
        <Stack spacing={2}>
          <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
            {role.role}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
            {role.description}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'right' }}>
            {role.users} Users
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );

  return (
    <Box>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 3 }} alignItems={{ md: 'center' }}>
        <SearchBar value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
      </Stack>

      {!isMobile ? (
        <TableContainer component={Paper} elevation={1}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>
                  <Typography sx={{ fontSize: '0.875rem' }}>Role</Typography>
                </TableCell>
                <TableCell>
                  <Typography sx={{ fontSize: '0.875rem' }}>Description</Typography>
                </TableCell>
                <TableCell align="right">
                  <Typography sx={{ fontSize: '0.875rem' }}>Users</Typography>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredRoles.map((role, index) => (
                <TableRow
                  key={role.id}
                  hover
                  sx={{
                    backgroundColor: index % 2 === 1 ? 'rgba(0, 0, 0, 0.02)' : 'transparent',
                    py: 1.5
                  }}
                >
                  <TableCell>
                    <Typography sx={{ fontWeight: 500, fontSize: '0.875rem' }}>{role.role}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5, fontSize: '0.875rem' }}>
                      {role.description}
                    </Typography>
                  </TableCell>
                  <TableCell align="right" sx={{ fontSize: '0.875rem' }}>
                    <Typography variant="body2" color="text.secondary">
                      {role.users} Users
                    </Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <Box>
          {filteredRoles.map((role) => (
            <MobileRoleCard key={role.id} role={role} />
          ))}
        </Box>
      )}

      {filteredRoles.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="body1" color="text.secondary">
            No roles found
          </Typography>
        </Box>
      )}
    </Box>
  );
}
