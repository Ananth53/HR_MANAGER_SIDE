import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, IconButton, Stack, Box, TextField, Button, Typography } from '@mui/material';
import { CloseOutlined, PlusOutlined } from '@ant-design/icons';

export default function InviteMembersModal({ open, onClose, emails, setEmails, onSend }) {
  const handleAddEmail = () => {
    if (emails.length < 5) {
      setEmails([...emails, '']);
    }
  };

  const handleChange = (index, value) => {
    const updated = [...emails];
    updated[index] = value;
    setEmails(updated);
  };

  const handleRemove = (index) => {
    const updated = [...emails];
    updated.splice(index, 1);
    setEmails(updated.length ? updated : ['']);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6">Invite Members</Typography>
        <IconButton onClick={onClose}>
          <CloseOutlined />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2}>
          {emails.map((email, index) => (
            <Box
              key={index}
              sx={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#f5f5f5',
                borderRadius: 1,
                px: 2,
                py: 1
              }}
            >
              <TextField
                placeholder="email@company.com"
                variant="standard"
                fullWidth
                value={email}
                onChange={(e) => handleChange(index, e.target.value)}
                InputProps={{
                  disableUnderline: true,
                  sx: { fontSize: '14px' }
                }}
                sx={{
                  backgroundColor: 'transparent',
                  flexGrow: 1,
                  mr: 1
                }}
              />
              <IconButton size="small" onClick={() => handleRemove(index)}>
                <CloseOutlined style={{ fontSize: '14px', color: 'gray' }} />
              </IconButton>
            </Box>
          ))}

          <Button startIcon={<PlusOutlined />} onClick={handleAddEmail} disabled={emails.length >= 5}>
            Add
          </Button>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button variant="contained" onClick={onSend}>
          Send Invite
        </Button>
      </DialogActions>
    </Dialog>
  );
}
