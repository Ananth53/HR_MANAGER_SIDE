import React, { useState, useEffect } from 'react';
import {
  Avatar,
  Box,
  Card,
  CardContent,
  FormControl,
  Grid,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme
} from '@mui/material';
import { DeleteOutlined as DeleteIcon, SortAscendingOutlined as SortIcon, CheckOutlined as CheckIcon } from '@ant-design/icons';
import { ROLES } from '../../../utils/constants';

const getAvatarText = (name) => {
  if (!name) return '';
  const words = name.trim().split(' ');
  return words.length === 1
    ? words[0].substring(0, 2).toUpperCase()
    : words
        .map((word) => word[0])
        .join('')
        .substring(0, 2)
        .toUpperCase();
};

export default function MembersTab({ members, handleDelete, handleRoleChange, handleSort, sortOrder }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [updatedMembers, setUpdatedMembers] = useState(new Set());

  const handleRoleUpdate = (memberId, newRole) => {
    handleRoleChange(memberId, newRole);

    setUpdatedMembers((prev) => new Set([...prev, memberId]));

    setTimeout(() => {
      setUpdatedMembers((prev) => {
        const newSet = new Set(prev);
        newSet.delete(memberId);
        return newSet;
      });
    }, 2000);
  };

  const MobileCard = ({ member }) => (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Stack spacing={2}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>{getAvatarText(member.name)}</Avatar>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="subtitle1">{member.name}</Typography>
              <Tooltip title={member.email} arrow enterTouchDelay={0} leaveTouchDelay={3000}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  noWrap
                  sx={{
                    maxWidth: 120,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    display: 'block'
                  }}
                >
                  {member.email}
                </Typography>
              </Tooltip>
            </Box>
            <Stack direction="row" spacing={1}>
              <IconButton onClick={() => handleDelete(member.id)} sx={{ color: 'error.main' }}>
                <DeleteIcon style={{ fontSize: 16 }} />
              </IconButton>
            </Stack>
          </Stack>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Stack direction="row" spacing={1} alignItems="center">
                <FormControl size="small" sx={{ minWidth: 100, flexGrow: 1 }}>
                  <Select value={member.role} onChange={(e) => handleRoleUpdate(member.id, e.target.value)}>
                    {ROLES.map((role) => (
                      <MenuItem key={role} value={role}>
                        {role}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                {updatedMembers.has(member.id) && <CheckIcon style={{ fontSize: 16, color: '#52c41a' }} />}
              </Stack>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="body2">Last Login: {member.lastLogin}</Typography>
            </Grid>
          </Grid>
        </Stack>
      </CardContent>
    </Card>
  );

  return (
    <>
      {members.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="body1" color="text.secondary">
            No members found
          </Typography>
        </Box>
      )}

      {!isMobile ? (
        <Paper elevation={1}>
          <TableContainer>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Typography>User</Typography>
                      <IconButton size="small" onClick={handleSort}>
                        <SortIcon style={{ fontSize: 18, transform: sortOrder === 'desc' ? 'rotate(180deg)' : 'none' }} />
                      </IconButton>
                    </Stack>
                  </TableCell>
                  <TableCell>Role</TableCell>
                  <TableCell>Last Login</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {members.map((member) => (
                  <TableRow key={member.id} hover>
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar sx={{ bgcolor: 'primary.main' }}>{getAvatarText(member.name)}</Avatar>
                        <Box>
                          <Typography>{member.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {member.email}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <FormControl size="small" sx={{ minWidth: 120 }}>
                          <Select value={member.role} onChange={(e) => handleRoleUpdate(member.id, e.target.value)}>
                            {ROLES.map((role) => (
                              <MenuItem key={role} value={role}>
                                {role}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                        {updatedMembers.has(member.id) && <CheckIcon style={{ fontSize: 18, color: '#52c41a' }} />}
                      </Stack>
                    </TableCell>
                    <TableCell>{member.lastLogin}</TableCell>
                    <TableCell>
                      <IconButton size="small" onClick={() => handleDelete(member.id)} sx={{ color: 'error.main' }}>
                        <DeleteIcon style={{ fontSize: 18 }} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      ) : (
        <Box>
          <Stack direction="row" justifyContent="flex-end" alignItems="center" sx={{ mb: 2 }}>
            <IconButton size="small" onClick={handleSort}>
              <SortIcon
                style={{
                  fontSize: 18,
                  transform: sortOrder === 'desc' ? 'rotate(180deg)' : 'none'
                }}
              />
            </IconButton>
            <Typography variant="body2" sx={{ ml: 1 }}>
              Sort by Name
            </Typography>
          </Stack>
          {members.map((member) => (
            <MobileCard key={member.id} member={member} />
          ))}
        </Box>
      )}
    </>
  );
}
