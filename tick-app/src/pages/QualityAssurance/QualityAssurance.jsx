import React from 'react'
import { Box, Typography, Paper, Avatar, TextField, InputAdornment, Button, IconButton, LinearProgress, Divider, List, ListItem, ListItemAvatar, ListItemText, Chip } from '@mui/material'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'
import SearchIcon from '@mui/icons-material/Search'
import Navbar from '../../components/Navbar'
import Sidebar from '../../components/Sidebar'

const users = [
  { name: 'Angela Smith', tasks: 18, avatar: 'https://randomuser.me/api/portraits/women/65.jpg' },
  { name: 'Karen William', tasks: 25, avatar: 'https://randomuser.me/api/portraits/women/66.jpg', selected: true },
  { name: 'Samantha William', tasks: 20, avatar: 'https://randomuser.me/api/portraits/women/67.jpg' },
  { name: 'Andy Hope', tasks: 12, avatar: 'https://randomuser.me/api/portraits/men/68.jpg' },
]

const tasks = [
  { name: 'Fabrication', date: 'Thu, Nov 23', avatar: 'https://randomuser.me/api/portraits/men/69.jpg', color: '#1976d2' },
  { name: 'Mechanical', date: 'Mon, Nov 15', avatar: 'https://randomuser.me/api/portraits/women/70.jpg', color: '#fbbf24' },
  { name: 'Electrical', date: 'Wed, Nov 15', avatar: 'https://randomuser.me/api/portraits/women/71.jpg', color: '#e53935' },
]

const recentActivity = [
  { text: 'Karen leave some comments on Konsep Illustrasi', date: 'Aug 10', color: '#22c55e' },
  { text: 'Karen change project info on Project Homepage', date: 'Aug 10', color: '#3b82f6' },
  { text: 'Andrea change the due date of Project Homepage', date: 'Aug 10', color: '#fbbf24' },
]

const taskProgress = [
  { name: 'Process 2', value: 3, total: 8, color: '#a78bfa' },
  { name: 'process 2', value: 6, total: 10, color: '#22c55e' },
  { name: 'Process 3', value: 2, total: 7, color: '#3b82f6' },
]

const projectAvatars = [
  'https://randomuser.me/api/portraits/women/65.jpg',
  'https://randomuser.me/api/portraits/women/66.jpg',
  'https://randomuser.me/api/portraits/women/67.jpg',
  'https://randomuser.me/api/portraits/men/68.jpg',
]

const QualityAssurance = () => {
  return (
    <Box sx={{ bgcolor: '#eaf2fb', minHeight: '100vh', fontFamily: 'Inter, Roboto, Arial, sans-serif', fontSize: 13 }}>
      <Navbar />
      <Sidebar />
      <Box sx={{ ml: '230px', pt: '80px', px: 4, pb: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, fontSize: 20 }}>
          Quality assurance
        </Typography>
        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          {/* Left column */}
          <Box sx={{ flex: 1, minWidth: 270, maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Assign task to */}
            <Paper sx={{ borderRadius: 3, p: 1, mb: 0.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 48 }}>
              <Typography sx={{ fontWeight: 600, fontSize: 15 }}>Assign task to</Typography>
              <IconButton size="small">
                <KeyboardArrowDownIcon />
              </IconButton>
            </Paper>
            {/* User list */}
            <Paper sx={{ borderRadius: 3, p: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField
                size="small"
                placeholder="Search"
                variant="outlined"
                sx={{
                  bgcolor: '#f3f6fa',
                  borderRadius: 2,
                  mb: 1,
                  '& .MuiOutlinedInput-root': { border: 'none', fontSize: 13, fontFamily: 'inherit', height: 36 },
                  '& fieldset': { border: 'none' }
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: '#b0b0b0' }} />
                    </InputAdornment>
                  ),
                }}
              />
              <List sx={{ p: 0 }}>
                {users.map((user, idx) => (
                  <ListItem
                    key={user.name}
                    sx={{
                      borderRadius: 2,
                      mb: 1,
                      bgcolor: user.selected ? '#eaf2fb' : 'transparent',
                      borderLeft: user.selected ? '4px solid #1976d2' : '4px solid transparent',
                      minHeight: 48,
                      px: 1.5,
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar src={user.avatar} />
                    </ListItemAvatar>
                    <ListItemText
                      primary={<Typography sx={{ fontWeight: 600, fontSize: 14 }}>{user.name}</Typography>}
                      secondary={<Typography sx={{ color: '#888', fontSize: 12 }}>{user.tasks} task on progress</Typography>}
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
            {/* Project card */}
            <Paper sx={{ borderRadius: 3, p: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                <Box>
                  <Typography sx={{ fontWeight: 700, fontSize: 15 }}>project 11</Typography>
                  <Typography sx={{ color: '#888', fontSize: 12 }}>Due Nov 24</Typography>
                </Box>
                <IconButton size="small">
                  <MoreHorizIcon />
                </IconButton>
              </Box>
              <Typography sx={{ color: '#444', fontSize: 13, mb: 1 }}>
                dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ut enim ad minim veniam
              </Typography>
              <Box sx={{ width: '100%', mb: 1 }}>
                <Typography sx={{ fontWeight: 500, fontSize: 13, mb: 0.5 }}>Project Progress</Typography>
                <LinearProgress variant="determinate" value={32} sx={{ height: 7, borderRadius: 5, bgcolor: '#eaf2fb', '& .MuiLinearProgress-bar': { bgcolor: '#22c55e' } }} />
                <Typography sx={{ color: '#888', fontSize: 12, mt: 0.5 }}>32%</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                {projectAvatars.map((src, idx) => (
                  <Avatar
                    key={src}
                    src={src}
                    sx={{
                      width: 24,
                      height: 24,
                      border: '2px solid #fff',
                      ml: idx === 0 ? 0 : -1.2,
                      boxShadow: 1,
                    }}
                  />
                ))}
                <Chip
                  label="+16 people"
                  size="small"
                  sx={{
                    ml: 1,
                    bgcolor: '#eaf2fb',
                    color: '#1976d2',
                    fontWeight: 600,
                    height: 22,
                    fontSize: 12,
                  }}
                />
              </Box>
            </Paper>
          </Box>
          {/* Middle column */}
          <Box sx={{ flex: 1, minWidth: 270, maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Weekly Progress */}
            <Paper sx={{ borderRadius: 3, p: 2, minHeight: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <Box sx={{ position: 'absolute', top: 12, right: 12 }}>
                <IconButton size="small">
                  <MoreHorizIcon />
                </IconButton>
              </Box>
              <Typography sx={{ color: '#888', fontSize: 13, mb: 1 }}>Start from Nov 7-14, 2020</Typography>
              <Box sx={{ position: 'relative', width: 160, height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
                <svg width="160" height="160">
                  <circle cx="80" cy="80" r="72" fill="#f3f6fa" />
                  <circle
                    cx="80"
                    cy="80"
                    r="72"
                    fill="none"
                    stroke="#22c55e"
                    strokeWidth="12"
                    strokeDasharray={2 * Math.PI * 72}
                    strokeDashoffset={2 * Math.PI * 72 * (1 - 0.75)}
                    strokeLinecap="round"
                  />
                </svg>
                <Typography sx={{ position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', fontWeight: 700, fontSize: 38, color: '#22c55e' }}>75%</Typography>
              </Box>
              <Typography sx={{ fontWeight: 600, fontSize: 16 }}>Tasks Completed</Typography>
            </Paper>
            {/* Recent Activity */}
            <Paper sx={{ borderRadius: 3, p: 2, minHeight: 180 }}>
              <Typography sx={{ fontWeight: 600, fontSize: 15, mb: 1 }}>Recent Activity</Typography>
              <List sx={{ p: 0 }}>
                {recentActivity.map((item, idx) => (
                  <ListItem key={idx} sx={{ alignItems: 'flex-start', px: 0, py: 0.7 }}>
                    <Box sx={{ width: 10, height: 10, bgcolor: item.color, borderRadius: '50%', mt: 0.7, mr: 1.5 }} />
                    <ListItemText
                      primary={<Typography sx={{ fontSize: 13 }}>{item.text}</Typography>}
                      secondary={<Typography sx={{ color: '#888', fontSize: 12 }}>{item.date}</Typography>}
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Box>
          {/* Right column */}
          <Box sx={{ flex: 1, minWidth: 270, maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Tasks */}
            <Paper sx={{ borderRadius: 3, p: 2, minHeight: 180 }}>
              <Typography sx={{ fontWeight: 600, fontSize: 15, mb: 1 }}>Tasks</Typography>
              <List sx={{ p: 0 }}>
                {tasks.map((task, idx) => (
                  <ListItem key={task.name} sx={{ px: 0, py: 0.7, alignItems: 'center' }}>
                    <ListItemText
                      primary={<Typography sx={{ fontSize: 13 }}>{task.name}</Typography>}
                      secondary={<Typography sx={{ color: '#888', fontSize: 12 }}>{task.date}</Typography>}
                    />
                    <Avatar src={task.avatar} sx={{ width: 28, height: 28, ml: 1, bgcolor: task.color }} />
                  </ListItem>
                ))}
              </List>
            </Paper>
            {/* Task Progress */}
            <Paper sx={{ borderRadius: 3, p: 2, minHeight: 180 }}>
              <Typography sx={{ fontWeight: 600, fontSize: 15, mb: 1 }}>Task Progress</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {taskProgress.map((tp, idx) => (
                  <Box key={tp.name}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography sx={{ fontSize: 13, color: tp.color, fontWeight: 600 }}>{tp.name}</Typography>
                      <Typography sx={{ fontSize: 13, color: '#888' }}>{tp.value}/{tp.total}</Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={tp.value / tp.total * 100}
                      sx={{
                        height: 7,
                        borderRadius: 5,
                        bgcolor: '#eaf2fb',
                        '& .MuiLinearProgress-bar': { bgcolor: tp.color }
                      }}
                    />
                  </Box>
                ))}
              </Box>
            </Paper>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default QualityAssurance