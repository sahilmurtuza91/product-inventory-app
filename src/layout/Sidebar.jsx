import React from 'react';
import { Box, Typography, List, ListItem, ListItemButton, ListItemIcon, ListItemText, useTheme } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import sidebarConstant from '../constants/sidebarConstant';

function SideBar({ setOpenSideBar, mobileOpen }) {
  const navigate = useNavigate();
  const location = useLocation();

  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const handleLinkClick = (path) => {
    navigate(path);
    if (setOpenSideBar) {
      setOpenSideBar(false);
    }
  };

  return (
    <Box sx={{ 
      height: '100%', 
      backgroundColor: isDark ? '#0f172a' : '#1e293b', 
      color: '#ffffff', 
      display: 'flex', 
      flexDirection: 'column',
      transition: 'background-color 0.3s ease'
      }}
    >
      <Box sx={{ 
        p: 2.5, 
        borderBottom: isDark ? '1px solid #1e293b' : '1px solid #334155',
        textAlign: 'center'
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 'bold', letterSpacing: '1px', color: '#818cf8' }}>
          Inventory app
        </Typography>
      </Box>

      <List sx={{ px: 1, py: 2 }}>
        {sidebarConstant.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem key={item.title} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                onClick={() => handleLinkClick(item.path)}
                sx={{
                  borderRadius: '8px',
                  backgroundColor: isActive ? '#4f46e5' : 'transparent',
                  '&:hover': {
                    backgroundColor: isActive 
                      ? '#4f46e5' 
                      : isDark ? '#1e293b' : '#334155'
                   },
                   transition: 'background-color 0.2s ease',
                }}
              >
                <ListItemIcon sx={{ color: isActive ? '#ffffff' : '#94a3b8', minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.title}
                  primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: isActive ? 'bold' : 'medium' }}
                  sx={{ color: isActive ? '#ffffff' : '#cbd5e1' }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
}

export default SideBar;