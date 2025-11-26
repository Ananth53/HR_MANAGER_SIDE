import React, { useState } from 'react';
import {
  Box,
  Tabs,
  Tab,
  Stack,
  Button,
  Container,
  useTheme,
  useMediaQuery,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  TextField,
  Typography
} from '@mui/material';
import { DownloadOutlined, UserAddOutlined, CloseOutlined, PlusOutlined } from '@ant-design/icons';

import MembersTab from './components/MembersTab';
import RolesTab from './components/RolesTab';
import GroupsTab from './components/GroupsTab';
import SuggestedInvitesTab from './components/SuggestedInvitesTab';
import SearchBar from 'components/SearchBar';
import InviteMembersModal from './components/InviteMembersModal';
import { PERMISSIONS_TABS } from '../../utils/constants';

export default function MembersPermissions() {
  const [activeTab, setActiveTab] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmails, setInviteEmails] = useState(['']);

  const [members, setMembers] = useState([
    {
      id: 1,
      name: 'Elsheba Solomon',
      email: 'elshebasolomonfscsdvsvsd2022@gmail.com',
      role: 'Admin',
      lastLogin: '06/02/2025 08:10 AM'
    },
    {
      id: 2,
      name: 'John Doe',
      email: 'john@gmail.com',
      role: 'Admin',
      lastLogin: '06/02/2025 08:10 AM'
    },
    {
      id: 3,
      name: 'Sarah',
      email: 'sarah@gmail.com',
      role: 'Guest',
      lastLogin: '06/01/2025 03:45 PM'
    }
  ]);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const filteredMembers = members.filter(
    (m) =>
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleTabChange = (_, newVal) => setActiveTab(newVal);

  const handleRoleChange = (id, newRole) => {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, role: newRole } : m)));
  };

  const handleDelete = (id) => setMembers((prev) => prev.filter((m) => m.id !== id));

  const handleSort = () => {
    const newOrder = sortOrder === 'asc' ? 'desc' : 'asc';
    setSortOrder(newOrder);
    setMembers((prev) => [...prev].sort((a, b) => (newOrder === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name))));
  };

  const handleDownloadCSV = () => {
    const headers = ['Name', 'Email', 'Role', 'Last Login'];
    const csv = [headers.join(','), ...filteredMembers.map((m) => [m.name, m.email, m.role, m.lastLogin].join(','))];
    const blob = new Blob([csv.join('\n')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'members.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleAddEmail = () => {
    if (inviteEmails.length < 5) {
      setInviteEmails([...inviteEmails, '']);
    }
  };

  const handleInviteChange = (index, value) => {
    const updated = [...inviteEmails];
    updated[index] = value;
    setInviteEmails(updated);
  };

  const handleSendInvites = () => {
    console.log('Inviting:', inviteEmails);
    setInviteEmails(['']);
    setInviteOpen(false);
  };

  return (
    <Container maxWidth="xl" disableGutters>
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          variant={isMobile ? 'scrollable' : 'standard'}
          scrollButtons={isMobile ? 'auto' : false}
        >
          {PERMISSIONS_TABS.map((label, i) => (
            <Tab key={i} label={label} />
          ))}
        </Tabs>
      </Box>

      {activeTab === 0 && (
        <>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 3 }} alignItems={{ md: 'center' }}>
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <Stack direction="row" spacing={2}>
              <Button variant="outlined" startIcon={<DownloadOutlined />} onClick={handleDownloadCSV}>
                {isMobile ? 'CSV' : 'Download CSV'}
              </Button>
              <Button variant="contained" startIcon={<UserAddOutlined />} onClick={() => setInviteOpen(true)}>
                {isMobile ? 'Invite' : 'Invite members'}
              </Button>
            </Stack>
          </Stack>

          <MembersTab
            members={filteredMembers}
            handleDelete={handleDelete}
            handleRoleChange={handleRoleChange}
            handleSort={handleSort}
            sortOrder={sortOrder}
          />
        </>
      )}

      {activeTab === 1 && <RolesTab members={members} />}
      {activeTab === 2 && <GroupsTab />}
      {activeTab === 3 && <SuggestedInvitesTab />}

      <InviteMembersModal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        emails={inviteEmails}
        setEmails={setInviteEmails}
        onSend={() => {
          console.log('Inviting:', inviteEmails);
          setInviteEmails(['']);
          setInviteOpen(false);
        }}
      />
    </Container>
  );
}
