import React from 'react'
import { Box, Typography, Paper, Button, TextField, InputAdornment, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, IconButton } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import Navbar from '../../components/Navbar'
import Sidebar from '../../components/Sidebar'

const products = [
  { name: 'Jane Cooper', manufacturer: 'Microsoft', phone: '(225) 555-0118', email: 'jane@microsoft.com', quantity: 10, status: 'Available' },
  { name: 'Floyd Miles', manufacturer: 'Yahoo', phone: '(205) 555-0100', email: 'floyd@yahoo.com', quantity: 0, status: 'Inactive' },
  { name: 'Ronald Richards', manufacturer: 'Adobe', phone: '(302) 555-0107', email: 'ronald@adobe.com', quantity: 0, status: 'Inactive' },
  { name: 'Marvin McKinney', manufacturer: 'Tesla', phone: '(252) 555-0126', email: 'marvin@tesla.com', quantity: 7, status: 'Available' },
  { name: 'Jerome Bell', manufacturer: 'Google', phone: '(629) 555-0129', email: 'jerome@google.com', quantity: 50, status: 'Available' },
  { name: 'Kathryn Murphy', manufacturer: 'Microsoft', phone: '(406) 555-0120', email: 'kathryn@microsoft.com', quantity: 70, status: 'Available' },
  { name: 'Jacob Jones', manufacturer: 'Yahoo', phone: '(208) 555-0112', email: 'jacob@yahoo.com', quantity: 30, status: 'Available' },
  { name: 'Kristin Watson', manufacturer: 'Facebook', phone: '(704) 555-0127', email: 'kristin@facebook.com', quantity: 0, status: 'Inactive' },
]

const InventoryManagement = () => {
  return (
    <Box sx={{ bgcolor: '#eaf2fb', minHeight: '100vh', fontFamily: 'Inter, Roboto, Arial, sans-serif', fontSize: 13 }}>
      <Navbar />
      <Sidebar />
      <Box sx={{ ml: '230px', pt: '80px', px: 4, pb: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, fontSize: 18 }}>
          Inventory management
        </Typography>
        <Paper sx={{ borderRadius: 4, p: 0, overflow: 'hidden', boxShadow: '0 2px 8px 0 rgba(16,30,54,0.04)' }}>
          {/* Header row */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', px: 4, pt: 3, pb: 2 }}>
            <Typography sx={{ fontWeight: 700, fontSize: 17 }}>All Products</Typography>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <TextField
                size="small"
                placeholder="Search"
                variant="outlined"
                sx={{
                  bgcolor: '#f3f6fa',
                  borderRadius: 2,
                  minWidth: 180,
                  '& .MuiOutlinedInput-root': { border: 'none', fontSize: 13, fontFamily: 'inherit' },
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
              <Button
                variant="outlined"
                endIcon={<KeyboardArrowDownIcon />}
                sx={{
                  bgcolor: '#f3f6fa',
                  color: '#222',
                  border: 'none',
                  fontWeight: 600,
                  borderRadius: 2,
                  px: 2,
                  minWidth: 100,
                  fontSize: 13,
                  fontFamily: 'inherit',
                  boxShadow: 'none',
                  '&:hover': { bgcolor: '#eaf2fb', border: 'none' }
                }}
              >
                Sort by : <span style={{ color: '#1976d2', marginLeft: 4 }}>Newest</span>
              </Button>
              <Button
                variant="contained"
                sx={{
                  bgcolor: '#1976d2',
                  fontWeight: 600,
                  borderRadius: 2,
                  px: 3,
                  fontSize: 13,
                  fontFamily: 'inherit',
                  boxShadow: 'none'
                }}
              >
                Add +
              </Button>
            </Box>
          </Box>
          {/* Table */}
          <TableContainer sx={{ px: 4 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, fontSize: 13, fontFamily: 'inherit' }}>Item Name</TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: 13, fontFamily: 'inherit' }}>Manufacturer</TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: 13, fontFamily: 'inherit' }}>Phone Number</TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: 13, fontFamily: 'inherit' }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: 13, fontFamily: 'inherit' }}>Quantity</TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: 13, fontFamily: 'inherit' }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {products.map((row, idx) => (
                  <TableRow key={row.name}>
                    <TableCell sx={{ fontSize: 13, fontFamily: 'inherit' }}>{row.name}</TableCell>
                    <TableCell sx={{ fontSize: 13, fontFamily: 'inherit' }}>{row.manufacturer}</TableCell>
                    <TableCell sx={{ fontSize: 13, fontFamily: 'inherit' }}>{row.phone}</TableCell>
                    <TableCell sx={{ fontSize: 13, fontFamily: 'inherit' }}>{row.email}</TableCell>
                    <TableCell sx={{ fontSize: 13, fontFamily: 'inherit' }}>{row.quantity}</TableCell>
                    <TableCell>
                      <Chip
                        label={row.status}
                        sx={{
                          bgcolor: row.status === 'Available' ? '#e7fbe9' : '#fdeaea',
                          color: row.status === 'Available' ? '#27ae60' : '#e53935',
                          fontWeight: 600,
                          fontSize: 12,
                          borderRadius: 1,
                          px: 0,
                          width: 80,
                          height: 28,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontFamily: 'inherit',
                        }}
                        size="small"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          {/* Footer */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', px: 4, py: 2, bgcolor: '#f3f6fa', fontSize: 12, fontFamily: 'inherit' }}>
            <Typography sx={{ color: '#888' }}>Showing data 1 to 8 of 256K entries</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Button variant="outlined" size="small" sx={{ minWidth: 28, px: 0, fontWeight: 700, bgcolor: '#fff', borderColor: '#e3e8f0', color: '#1976d2', fontSize: 12, fontFamily: 'inherit' }}>{'<'}</Button>
              <Button variant="contained" size="small" sx={{ minWidth: 28, px: 0, fontWeight: 700, bgcolor: '#1976d2', fontSize: 12, fontFamily: 'inherit' }}>1</Button>
              <Button variant="outlined" size="small" sx={{ minWidth: 28, px: 0, fontWeight: 700, bgcolor: '#fff', borderColor: '#e3e8f0', color: '#1976d2', fontSize: 12, fontFamily: 'inherit' }}>2</Button>
              <Button variant="outlined" size="small" sx={{ minWidth: 28, px: 0, fontWeight: 700, bgcolor: '#fff', borderColor: '#e3e8f0', color: '#1976d2', fontSize: 12, fontFamily: 'inherit' }}>3</Button>
              <Typography sx={{ color: '#888', px: 1 }}>...</Typography>
              <Button variant="outlined" size="small" sx={{ minWidth: 28, px: 0, fontWeight: 700, bgcolor: '#fff', borderColor: '#e3e8f0', color: '#1976d2', fontSize: 12, fontFamily: 'inherit' }}>40</Button>
              <Button variant="outlined" size="small" sx={{ minWidth: 28, px: 0, fontWeight: 700, bgcolor: '#fff', borderColor: '#e3e8f0', color: '#1976d2', fontSize: 12, fontFamily: 'inherit' }}>{'>'}</Button>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  )
}

export default InventoryManagement