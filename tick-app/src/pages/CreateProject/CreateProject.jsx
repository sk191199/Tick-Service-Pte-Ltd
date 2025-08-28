import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  MenuItem,
  Checkbox,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Divider,
  Select,
  FormControl,
  InputLabel
} from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';

const roles = [
  { name: 'Yash', role: 'Team lead' },
  { name: 'Yash', role: 'Team lead' },
  { name: 'Yash', role: 'Team lead' },
  { name: 'Yash', role: 'Team lead' },
  { name: 'Yash', role: 'Team lead' },
  { name: 'Yash', role: 'Team lead' },
];

const CreateProject = () => {
  const [selectedRoles, setSelectedRoles] = useState([0]);
  const [projectType, setProjectType] = useState('');

  const handleRoleToggle = (idx) => {
    setSelectedRoles((prev) =>
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  return (
    <Box sx={{ bgcolor: '#eaf2fb', minHeight: '100vh' }}>
      <Navbar />
      <Sidebar />
      <Box sx={{ ml: '230px', pt: '80px', px: 4, pb: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
          Create Project
        </Typography>
        <Paper sx={{ p: 4, borderRadius: 3, maxWidth: 1100, mx: 'auto' }}>
          {/* Top row: Title, Type, Start, End */}
          <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
            <TextField
              label="Project Title"
              fullWidth
              variant="outlined"
              InputLabelProps={{ shrink: true }}
              sx={{ flex: 2 }}
            />
            <FormControl fullWidth sx={{ flex: 1 }}>
              <InputLabel shrink>Project Type</InputLabel>
              <Select
                value={projectType}
                onChange={e => setProjectType(e.target.value)}
                displayEmpty
                label="Project Type"
                notched
              >
                <MenuItem value=""><em>COMMUNITY</em></MenuItem>
                <MenuItem value="Type1">Type 1</MenuItem>
                <MenuItem value="Type2">Type 2</MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="Start Date"
              variant="outlined"
              InputLabelProps={{ shrink: true }}
              placeholder="DD/MM/YYYY"
              sx={{ flex: 1 }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton size="small">
                      <CalendarTodayIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
            <TextField
              label="End Date"
              variant="outlined"
              InputLabelProps={{ shrink: true }}
              placeholder="DD/MM/YYYY"
              sx={{ flex: 1 }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton size="small">
                      <CalendarTodayIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
          </Box>
          {/* Description */}
          <Box sx={{ mb: 3 }}>
            <TextField
              label="Project Description"
              fullWidth
              multiline
              minRows={3}
              variant="outlined"
              InputLabelProps={{ shrink: true }}
            />
          </Box>
          {/* Project Roles */}
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Box sx={{ flex: 1, minWidth: 320 }}>
              <Typography sx={{ fontWeight: 600, mb: 1 }}>Project Roles</Typography>
              <Paper variant="outlined" sx={{ borderRadius: 2, p: 2 }}>
                <Typography sx={{ fontWeight: 500, mb: 1 }}>Team Lead</Typography>
                <List dense>
                  {roles.map((r, idx) => (
                    <React.Fragment key={idx}>
                      <ListItem>
                        <ListItemText
                          primary={r.name}
                          secondary={<span style={{ color: '#b0b0b0', fontStyle: 'italic' }}>{r.role}</span>}
                        />
                        <ListItemSecondaryAction>
                          <Checkbox
                            edge="end"
                            checked={selectedRoles.includes(idx)}
                            onChange={() => handleRoleToggle(idx)}
                          />
                        </ListItemSecondaryAction>
                      </ListItem>
                      {idx < roles.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              </Paper>
            </Box>
            <Box sx={{ flex: 2 }} />
          </Box>
          {/* Buttons */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 4 }}>
            <Button variant="contained" sx={{ bgcolor: '#1976d2', fontWeight: 600, px: 4 }}>
              Create
            </Button>
            <Button variant="outlined" sx={{ bgcolor: '#f3f6fa', color: '#1976d2', borderColor: '#e3e8f0', px: 4 }}>
              Delete
            </Button>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
};

export default CreateProject;