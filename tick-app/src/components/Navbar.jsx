import React from 'react';
import { AppBar, Toolbar, Typography, Box, Avatar, InputBase, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';

import logo from '../images/logo.png';

const Navbar = () => (
  <AppBar
    position="fixed"
    elevation={0}
    sx={{
      bgcolor: '#fff',
      color: '#222',
      width: '100%',
      borderBottom: '1px solid #e3e8f0',
      zIndex: 1200,
    }}
  >
    <Toolbar sx={{ minHeight: 64, display: 'flex', justifyContent: 'space-between', px: 3 }}>
      {/* Left: Logo and company name */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <img src={logo} alt="Tick Service Pte Ltd" style={{ width: 180, height: 32, marginRight: 8 }} />
        
      </Box>
      {/* Center: Search bar */}
      <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
        <Box sx={{
          bgcolor: '#f3f6fa',
          px: 2,
          py: 0.5,
          borderRadius: 2,
          display: 'flex',
          alignItems: 'center',
          minWidth: 320,
          maxWidth: 400,
          width: '100%',
        }}>
          <SearchIcon sx={{ color: '#888', mr: 1 }} />
          <InputBase
            placeholder="Search for anything..."
            sx={{ fontSize: 15, width: '100%' }}
          />
        </Box>
      </Box>
      {/* Right: Notification, user info, avatar */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <IconButton>
          <NotificationsNoneOutlinedIcon sx={{ color: '#1976d2' }} />
        </IconButton>
        <Box sx={{ textAlign: 'right', mr: 1 }}>
          <Typography sx={{ fontWeight: 500, fontSize: 15 }}>Anima Agrawal</Typography>
          <Typography sx={{ color: '#888', fontSize: 13 }}>UP, India</Typography>
        </Box>
        <Avatar alt="Anima Agrawal" src="https://randomuser.me/api/portraits/women/79.jpg" />
      </Box>
    </Toolbar>
  </AppBar>
);

export default Navbar;