import React from 'react';
import { Box, List, ListItem, ListItemIcon, ListItemText, Typography } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import AssignmentIcon from '@mui/icons-material/Assignment';
import DashboardIcon from '@mui/icons-material/Dashboard';
import InventoryIcon from '@mui/icons-material/Inventory';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DescriptionIcon from '@mui/icons-material/Description';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import BarChartIcon from '@mui/icons-material/BarChart';
import SettingsIcon from '@mui/icons-material/Settings';

const menuItems = [
  { text: 'Home', icon: <HomeIcon />, path: '/' },
  { text: 'Project planning', icon: <AssignmentIcon />, path: '/project-planning' },
  { text: 'Pre-fabrication tracking', icon: <DashboardIcon />, path: '/pre-fabrication-tracking' },
  { text: 'Inventory management', icon: <InventoryIcon />, path: '/inventory-management' },
  { text: 'Quality assurance', icon: <CheckCircleIcon />, path: '/quality-assurance' },
  { text: 'Documentation', icon: <DescriptionIcon />, path: '/documentation' },
  { text: 'Sales', icon: <MonetizationOnIcon />, path: '/sales' },
  { text: 'Reporting', icon: <BarChartIcon />, path: '/reporting' },
  { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <Box
      sx={{
        width: 230,
        bgcolor: '#fff',
        height: 'calc(100vh - 64px)',
        borderRight: '1px solid #e3e8f0',
        position: 'fixed',
        left: 0,
        top: 64,
        pt: 2,
        display: 'flex',
        flexDirection: 'column',
        zIndex: 1100,
      }}
    >
      <List>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.text}
            component={Link}
            to={item.path}
            selected={location.pathname === item.path}
            sx={{
              py: 1.2,
              fontWeight: location.pathname === item.path ? 700 : 400,
              color: location.pathname === item.path ? '#1976d2' : '#222',
              '& .MuiListItemIcon-root': {
                color: '#1976d2',
                minWidth: 36,
              },
            }}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText
              primary={
                <Typography
                  sx={{
                    fontWeight: location.pathname === item.path ? 700 : 400,
                    color: location.pathname === item.path ? '#1976d2' : '#222',
                    fontSize: 15,
                  }}
                >
                  {item.text}
                </Typography>
              }
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default Sidebar;