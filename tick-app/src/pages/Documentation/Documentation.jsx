import React from 'react'
import { Box, Typography, Paper, Avatar, Chip, IconButton } from '@mui/material'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'
import Navbar from '../../components/Navbar'
import Sidebar from '../../components/Sidebar'

const docs = [
  {
    id: 1,
    title: 'Project 1',
    status: 'Completed',
    statusColor: '#d1fae5',
    statusTextColor: '#27ae60',
    number: '#402235',
    opened: '10 days ago',
    by: 'Yash Ghori',
    start: '25/3/2023',
    end: '25/3/2023',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: 2,
    title: 'Project 2',
    status: 'Completed',
    statusColor: '#d1fae5',
    statusTextColor: '#27ae60',
    number: '#402235',
    opened: '10 days ago',
    by: 'Yash Ghori',
    start: '25/3/2023',
    end: '25/3/2023',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
  },
  {
    id: 3,
    title: 'Project 3',
    status: 'Ongoing',
    statusColor: '#fdeaea',
    statusTextColor: '#e53935',
    number: '#402235',
    opened: '10 days ago',
    by: 'Yash Ghori',
    start: '25/3/2023',
    end: '25/3/2023',
    avatar: 'https://randomuser.me/api/portraits/men/46.jpg',
  },
  {
    id: 4,
    title: 'Project 4',
    status: 'Ongoing',
    statusColor: '#fdeaea',
    statusTextColor: '#e53935',
    number: '#402235',
    opened: '10 days ago',
    by: 'Yash Ghori',
    start: '25/3/2023',
    end: '25/3/2023',
    avatar: 'https://randomuser.me/api/portraits/men/47.jpg',
  },
  {
    id: 5,
    title: 'Project 5',
    status: 'Completed',
    statusColor: '#d1fae5',
    statusTextColor: '#27ae60',
    number: '#402235',
    opened: '10 days ago',
    by: 'Yash Ghori',
    start: '25/3/2023',
    end: '25/3/2023',
    avatar: 'https://randomuser.me/api/portraits/men/48.jpg',
  },
]

const Documentation = () => {
  return (
    <Box sx={{ bgcolor: '#eaf2fb', minHeight: '100vh' }}>
      <Navbar />
      <Sidebar />
      <Box sx={{ ml: '230px', pt: '80px', px: 4, pb: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
          Documentation
        </Typography>
        <Box
          sx={{
            bgcolor: '#fff',
            borderRadius: 4,
            p: { xs: 2, md: 4 },
            maxWidth: 1200,
            mx: 'auto',
            boxShadow: '0 2px 16px 0 rgba(16,30,54,0.06)',
          }}
        >
          {docs.map((doc, idx) => (
            <Paper
              key={doc.id}
              sx={{
                display: 'flex',
                alignItems: 'center',
                mb: idx < docs.length - 1 ? 3 : 0,
                p: 2.5,
                borderRadius: 3,
                boxShadow: '0 2px 8px 0 rgba(16,30,54,0.04)',
                gap: 2,
              }}
              elevation={0}
            >
              {/* Icon */}
              <Box sx={{ mr: 2, color: '#1976d2', fontSize: 28 }}>
                <span role="img" aria-label="doc">🗂️</span>
              </Box>
              {/* Main info */}
              <Box sx={{ flex: 2 }}>
                <Typography sx={{ fontWeight: 700, fontSize: 17 }}>
                  {doc.title}
                </Typography>
                <Typography sx={{ color: '#888', fontSize: 13, mt: 0.5 }}>
                  {doc.number} Opened {doc.opened} by{' '}
                  <span style={{ fontWeight: 600, color: '#222' }}>{doc.by}</span>
                </Typography>
              </Box>
              {/* Status */}
              <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Chip
                  label={doc.status}
                  sx={{
                    bgcolor: doc.statusColor,
                    color: doc.statusTextColor,
                    fontWeight: 600,
                    fontSize: 14,
                    px: 2,
                    height: 28,
                  }}
                  size="small"
                />
              </Box>
              {/* Dates */}
              <Box sx={{ flex: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CalendarTodayIcon sx={{ color: '#888', fontSize: 18 }} />
                  <Box>
                    <Typography sx={{ color: '#888', fontSize: 12 }}>Start Date</Typography>
                    <Typography sx={{ fontWeight: 600, fontSize: 14 }}>{doc.start}</Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CalendarTodayIcon sx={{ color: '#888', fontSize: 18 }} />
                  <Box>
                    <Typography sx={{ color: '#888', fontSize: 12 }}>End Date</Typography>
                    <Typography sx={{ fontWeight: 600, fontSize: 14 }}>{doc.end}</Typography>
                  </Box>
                </Box>
              </Box>
              {/* Avatar */}
              <Box sx={{ flex: 0, mr: 2 }}>
                <Avatar src={doc.avatar} sx={{ width: 40, height: 40 }} />
              </Box>
              {/* Chat and more */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton>
                  <ChatBubbleOutlineIcon sx={{ color: '#888' }} />
                </IconButton>
                <IconButton>
                  <MoreHorizIcon sx={{ color: '#888' }} />
                </IconButton>
              </Box>
            </Paper>
          ))}
          {/* Footer */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', mt: 3, gap: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#888', fontSize: 14 }}>
              <span role="img" aria-label="tasks">📋</span> 50 tasks
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#888', fontSize: 14 }}>
              <span role="img" aria-label="files">📁</span> 15 files
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default Documentation