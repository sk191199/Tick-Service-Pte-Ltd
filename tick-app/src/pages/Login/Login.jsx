import React, { useState } from 'react';
import {
  Box,
  TextField,
  Checkbox,
  FormControlLabel,
  Button,
  Link,
  IconButton,
  InputAdornment,
  Paper,
  Typography
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useNavigate } from 'react-router-dom'; // Add this import

import logo from '../../images/logo.png';
import login_img from '../../images/login_img.png';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate(); // Add this line

  // Simulate login
  const handleLogin = (e) => {
    e.preventDefault();
    // Add your real authentication logic here
    navigate('/'); // Redirect to dashboard
  };

  return (
    <Box
      sx={{
        maxHeight: '100vh',
        bgcolor: '#fff',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Logo at top left */}
      <Box sx={{ width: '100%', px: 6, pt: 4, pb: 2 }}>
        <Box
          component="img"
          src={logo}
          alt="Tick Service Pte Ltd"
          sx={{ width: 180, height: 'auto' }}
        />
      </Box>
      {/* Centered content */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Left Illustration */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: 0,
          }}
        >
          <Box
            component="img"
            src={login_img}
            alt="login illustration"
            sx={{
              width: '80%',
              maxWidth: 400,
              minWidth: 250,
              height: 500,
            }}
          />
        </Box>
        {/* Right Login Form */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: 0,
          }}
        >
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, md: 6 },
              width: '100%',
              maxWidth: 400,
              boxShadow: 'none',
              bgcolor: 'transparent',
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
              Welcome back, User
            </Typography>
            <Typography sx={{ color: 'text.secondary', mb: 3 }}>
              Welcome back! Please enter your details.
            </Typography>
            <Box component="form" noValidate autoComplete="off" onSubmit={handleLogin}>
              <TextField
                label="Email"
                variant="standard"
                fullWidth
                margin="normal"
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                label="Password"
                variant="standard"
                type={showPassword ? 'text' : 'password'}
                fullWidth
                margin="normal"
                InputLabelProps={{ shrink: true }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={() => setShowPassword((show) => !show)}
                        edge="end"
                        size="small"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
              <FormControlLabel
                control={<Checkbox />}
                label="Terms & Conditions"
                sx={{ mt: 1, mb: 2 }}
              />
              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{
                  bgcolor: '#111',
                  color: '#fff',
                  fontWeight: 600,
                  py: 1.5,
                  borderRadius: 1,
                  mb: 2,
                  '&:hover': { bgcolor: '#222' }
                }}
              >
                Log in
              </Button>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Link href="#" underline="hover" sx={{ fontSize: 14 }}>
                  Forgot Password
                </Link>
                <Link href="#" underline="hover" sx={{ fontSize: 14 }}>
                  Need help?
                </Link>
              </Box>
            </Box>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
};

export default Login;