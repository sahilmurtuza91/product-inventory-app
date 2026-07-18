import React from 'react';
import { Outlet } from 'react-router-dom';
import { Box, Container, Paper, Typography, Avatar } from '@mui/material';

function AuthLayout() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        backgroundColor: '#f8fafc',
        py: 6,
      }}
    >
      <Container maxWidth="sm">
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            mb: 4,
          }}
        > 
          <Typography
            component="h1"
            variant="h4"
            sx={{
              fontWeight: 800,
              color: '#0f172a',
              letterSpacing: '-0.025em',
              mt: 1,
            }}
          >
            Inventory app
          </Typography>
          
          <Typography
            variant="body2"
            sx={{
              color: '#64748b',
              mt: 1,
            }}
          >
            Product Inventory & Order Lifecycle Management
          </Typography>
        </Box>

        {/* <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 3,
            border: '1px solid #e2e8f0',
            backgroundColor: '#ffffff',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)',
          }}
        > */}
          <Outlet />
        {/* </Paper> */}
      </Container>
    </Box>
  );
}

export default AuthLayout;