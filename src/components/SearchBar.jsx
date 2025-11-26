import React from 'react';
import { TextField, InputAdornment, useTheme } from '@mui/material';
import { SearchOutlined as SearchIcon } from '@ant-design/icons';

export default function SearchBar({ value, onChange, placeholder = 'Search', sx = {} }) {
  const theme = useTheme();

  return (
    <TextField
      placeholder={placeholder}
      variant="outlined"
      size="small"
      value={value}
      onChange={onChange}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon style={{ color: theme.palette.text.secondary }} />
          </InputAdornment>
        )
      }}
      sx={{ flexGrow: 1, maxWidth: 400, ...sx }}
    />
  );
}
