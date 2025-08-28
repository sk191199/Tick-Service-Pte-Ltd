import React from 'react';
import { Box, Typography, Button, Paper, Chip, Avatar} from '@mui/material';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import EditIcon from '@mui/icons-material/Edit';
import { useNavigate } from 'react-router-dom';

const projects = [
  {
    id: 1,
    title: 'Project 1',
    status: 'Offtrack',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    date: '05 APRIL 2023',
    issues: 14,
    avatars: [
      'https://randomuser.me/api/portraits/men/32.jpg',
      'https://randomuser.me/api/portraits/women/44.jpg',
      'https://randomuser.me/api/portraits/men/45.jpg',
    ],
    more: 2,
  },
  {
    id: 2,
    title: 'Project 2',
    status: 'Offtrack',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    date: '05 APRIL 2023',
    issues: 14,
    avatars: [
      'https://randomuser.me/api/portraits/men/46.jpg',
      'https://randomuser.me/api/portraits/women/47.jpg',
      'https://randomuser.me/api/portraits/men/48.jpg',
    ],
    more: 2,
  },
  {
    id: 3,
    title: 'Project 3',
    status: 'Offtrack',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    date: '05 APRIL 2023',
    issues: 14,
    avatars: [
      'https://randomuser.me/api/portraits/men/49.jpg',
      'https://randomuser.me/api/portraits/women/50.jpg',
      'https://randomuser.me/api/portraits/men/51.jpg',
    ],
    more: 2,
  },
  {
    id: 4,
    title: 'Project 4',
    status: 'Offtrack',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    date: '05 APRIL 2023',
    issues: 14,
    avatars: [
      'https://randomuser.me/api/portraits/men/52.jpg',
      'https://randomuser.me/api/portraits/women/53.jpg',
      'https://randomuser.me/api/portraits/men/54.jpg',
    ],
    more: 2,
  },
  {
    id: 5,
    title: 'Project 5',
    status: 'Offtrack',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    date: '05 APRIL 2023',
    issues: 14,
    avatars: [
      'https://randomuser.me/api/portraits/men/55.jpg',
      'https://randomuser.me/api/portraits/women/56.jpg',
      'https://randomuser.me/api/portraits/men/57.jpg',
    ],
    more: 2,
  },
  {
    id: 6,
    title: 'Project 6',
    status: 'Offtrack',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    date: '05 APRIL 2023',
    issues: 14,
    avatars: [
      'https://randomuser.me/api/portraits/men/58.jpg',
      'https://randomuser.me/api/portraits/women/59.jpg',
      'https://randomuser.me/api/portraits/men/60.jpg',
    ],
    more: 2,
  },
];

const ProjectPlanning = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ bgcolor: '#eaf2fb', minHeight: '100vh' }}>
      <Navbar />
      <Sidebar />
      <Box sx={{ ml: '230px', pt: '80px', px: 4, pb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Project Planning
          </Typography>
          <Button
            variant="contained"
            sx={{ bgcolor: '#1976d2', fontWeight: 600, borderRadius: 2, px: 4 }}
            onClick={() => navigate('/create-project')}
          >
            Create
          </Button>
        </Box>
        {/* Projects Flex Layout */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {Array.from({ length: Math.ceil(projects.length / 3) }).map((_, rowIdx) => (
            <Box key={rowIdx} sx={{ display: 'flex', gap: 3 }}>
              {projects.slice(rowIdx * 3, rowIdx * 3 + 3).map((project) => (
                <Paper
                  key={project.id}
                  sx={{
                    flex: 1,
                    p: 3,
                    borderRadius: 3,
                    position: 'relative',
                    minHeight: 220,
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
                      {project.title}
                      <EditIcon sx={{ fontSize: 18, ml: 1, color: '#1976d2', cursor: 'pointer' }} />
                    </Typography>
                    <Chip label={project.status} size="small" sx={{ bgcolor: '#fdeaea', color: '#e53935', fontWeight: 600 }} />
                  </Box>
                  <Typography sx={{ color: '#444', fontSize: 15, mb: 2, minHeight: 60 }}>
                    {project.description}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Typography sx={{ color: '#e53935', fontWeight: 600, fontSize: 15, mr: 2 }}>
                      <span role="img" aria-label="timer" style={{ marginRight: 4 }}>⏳</span>
                      {project.date}
                    </Typography>
                    <Box sx={{ flex: 1 }} />
                    <Typography sx={{ color: '#888', fontSize: 15, display: 'flex', alignItems: 'center' }}>
                      <span style={{ marginRight: 4 }}>📝</span>
                      {project.issues} issues
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                    {project.avatars.map((src, idx) => (
                      <Avatar
                        key={src}
                        src={src}
                        sx={{
                          width: 28,
                          height: 28,
                          border: '2px solid #fff',
                          ml: idx === 0 ? 0 : -1.2,
                          boxShadow: 1,
                        }}
                      />
                    ))}
                    <Chip
                      label={`+${project.more}`}
                      size="small"
                      sx={{
                        ml: 1,
                        bgcolor: '#eaf2fb',
                        color: '#1976d2',
                        fontWeight: 600,
                        height: 24,
                      }}
                    />
                  </Box>
                </Paper>
              ))}
              {/* Fill empty columns if needed */}
              {Array.from({ length: 3 - projects.slice(rowIdx * 3, rowIdx * 3 + 3).length }).map((_, i) => (
                <Box key={i} sx={{ flex: 1 }} />
              ))}
            </Box>
          ))}
        </Box>
        {/* Pagination */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', mt: 4, gap: 2 }}>
          <Typography sx={{ color: '#888', fontSize: 15, cursor: 'pointer' }}>Previous</Typography>
          <Button variant="outlined" size="small" sx={{ minWidth: 32, px: 0, fontWeight: 700, bgcolor: '#fff', borderColor: '#1976d2', color: '#1976d2' }}>1</Button>
          <Button variant="contained" size="small" sx={{ minWidth: 32, px: 0, fontWeight: 700, bgcolor: '#1976d2' }}>2</Button>
          <Button variant="outlined" size="small" sx={{ minWidth: 32, px: 0, fontWeight: 700, bgcolor: '#fff', borderColor: '#1976d2', color: '#1976d2' }}>3</Button>
          <Typography sx={{ color: '#888', fontSize: 15, cursor: 'pointer' }}>Next</Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default ProjectPlanning;