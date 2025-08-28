import React from 'react';
import { Box, Typography, Paper, Chip, List, ListItem, ListItemText, Divider } from '@mui/material';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const salesData = [
  { name: 'Oct 2021', Projects: 10, Snapshots: 7 },
  { name: 'Nov 2021', Projects: 12, Snapshots: 9 },
  { name: 'Dec 2021', Projects: 14, Snapshots: 11 },
  { name: 'Jan 2022', Projects: 13, Snapshots: 10 },
  { name: 'Feb 2022', Projects: 15, Snapshots: 12 },
  { name: 'Mar 2022', Projects: 12, Snapshots: 9 },
  { name: 'Apr 2022', Projects: 11, Snapshots: 8 },
];

const salesOverview = [
  { name: 'Completed', value: 32, color: '#3b82f6' },
  { name: 'On Hold', value: 25, color: '#06b6d4' },
  { name: 'On Progress', value: 25, color: '#f59e42' },
  { name: 'Pending', value: 18, color: '#ef4444' },
];

const expenseOverview = [
  { name: 'Material', value: 40, color: '#ef4444' },
  { name: 'Labor', value: 30, color: '#f59e42' },
  { name: 'Expense', value: 20, color: '#3b82f6' },
  { name: 'Administrative', value: 10, color: '#22c55e' },
];

const recentActivity = [
  { text: 'New sale recorded for $410', date: '2025-07-01', ago: '2h ago' },
  { text: 'Expense report submitted', date: '2025-07-01', ago: '5h ago' },
  { text: 'Invoice #1934 sent to client', date: '2025-07-01', ago: '12h ago' },
  { text: 'Payment received for Invoice #1200', date: '2025-07-08', ago: '2d ago' },
];

// Custom label function for Pie/Donut charts
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, value }) => {
  const RADIAN = Math.PI / 180;
  // Position label in the middle of the arc
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="#fff"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={15}
      fontWeight={600}
    >
      {value}
    </text>
  );
};

const Dashboard = () => (
  <Box sx={{ bgcolor: '#eaf2fb', minHeight: '100vh' }}>
    <Navbar />
    <Sidebar />
    <Box sx={{ ml: '230px', pt: '80px', px: 4, pb: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        Dashboard
      </Typography>
      <Box sx={{ display: 'flex', gap: 3, mb: 3 }}>
        <Paper sx={{ flex: 2, p: 3, borderRadius: 3 }}>
          <Typography sx={{ fontWeight: 600, fontSize: 16, mb: 1 }}>
            Total Sales: <span style={{ fontWeight: 700, fontSize: 22 }}>$4,500</span>
          </Typography>
          <Typography sx={{ color: '#22c55e', fontSize: 13, mb: 2 }}>
            112% from last month
          </Typography>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={salesData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="Projects" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="Snapshots" stroke="#ef4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Paper>
      </Box>
      {/* Charts and legends in a row */}
      <Box sx={{ display: 'flex', gap: 3, mb: 3 }}>
        {/* Pie Chart for Sales Overview */}
        <Paper sx={{ flex: 1, p: 3, borderRadius: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1, gap: 3 }}>
              <Typography sx={{ fontWeight: 600 }}>
                Sales Overview: <span style={{ color: '#22c55e', fontWeight: 700 }}>+24 Orders</span>
              </Typography>
              <Chip label="This Month" size="small" sx={{ bgcolor: '#eaf2fb', color: '#1976d2' }} />
            </Box>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={salesOverview}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  innerRadius={0}
                  label={renderCustomLabel}
                  labelLine={false}
                >
                  {salesOverview.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </Box>
          {/* Legend in column */}
          <Box sx={{ minWidth: 120, ml: 2 }}>
            {salesOverview.map((entry) => (
              <Box key={entry.name} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Box sx={{
                  width: 16,
                  height: 16,
                  bgcolor: entry.color,
                  borderRadius: '50%',
                  mr: 1.5,
                  border: '1px solid #e3e8f0'
                }} />
                <Typography sx={{ fontSize: 15 }}>{entry.name}</Typography>
              </Box>
            ))}
          </Box>
        </Paper>
        {/* Donut Chart for Total Expense */}
        <Paper sx={{ flex: 1, p: 3, borderRadius: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography sx={{ fontWeight: 600 }}>
                Total Expense: <span style={{ color: '#ef4444', fontWeight: 700 }}>$2,300</span>
              </Typography>
              <Chip label="This month" size="small" sx={{ bgcolor: '#eaf2fb', color: '#1976d2' }} />
            </Box>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={expenseOverview}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  innerRadius={45}
                  label={renderCustomLabel}
                  labelLine={false}
                >
                  {expenseOverview.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </Box>
          {/* Legend in column */}
          <Box sx={{ minWidth: 120, ml: 2 }}>
            {expenseOverview.map((entry) => (
              <Box key={entry.name} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Box sx={{
                  width: 16,
                  height: 16,
                  bgcolor: entry.color,
                  borderRadius: '50%',
                  mr: 1.5,
                  border: '1px solid #e3e8f0'
                }} />
                <Typography sx={{ fontSize: 15 }}>{entry.name}</Typography>
              </Box>
            ))}
          </Box>
        </Paper>
      </Box>
      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <Typography sx={{ fontWeight: 600, mb: 2 }}>Recent Activity</Typography>
        <List>
          {recentActivity.map((item, idx) => (
            <React.Fragment key={item.text}>
              <ListItem sx={{ py: 1.2 }}>
                <ListItemText
                  primary={item.text}
                  secondary={
                    <span>
                      <span style={{ color: '#888', fontSize: 13 }}>{item.date}</span>
                      <span style={{ marginLeft: 16, color: '#1976d2', fontSize: 13 }}>{item.ago}</span>
                    </span>
                  }
                />
              </ListItem>
              {idx < recentActivity.length - 1 && <Divider />}
            </React.Fragment>
          ))}
        </List>
      </Paper>
    </Box>
  </Box>
);

export default Dashboard;