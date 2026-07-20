import React from "react";
import { Box, Typography, useTheme } from "@mui/material";

export default function DashboardCard({ title, value, icon, trendColor }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      sx={{
        backgroundColor: theme.palette.background.paper,
        borderRadius: "15px",
        height: "120px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1.5rem",
        border: isDark ? "1px solid #334155" : "1px solid #f1f5f9",
        boxShadow: isDark
          ? "0px 4px 12px rgba(0, 0, 0, 0.2)"
          : "0px 4px 12px rgba(0, 0, 0, 0.03)",
        transition: "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",

        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: isDark
            ? "0px 12px 24px rgba(0, 0, 0, 0.4)"
            : "0px 12px 24px rgba(0, 0, 0, 0.08)",
          cursor: "pointer",
          "& .mini-icon-box": {
            backgroundColor: isDark ? "#6366f1" : "#1e293b",
            color: "white",
          },
        },
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <Typography sx={{ 
            color: theme.palette.text.secondary, 
            fontSize: "14px", 
            fontWeight: "600" 
          }}
        >
          {title}
        </Typography>
        <Typography sx={{ 
            color: theme.palette.text.primary, 
            fontWeight: "800", 
            fontSize: "26px", 
            lineHeight: 1 
          }}
        >
          {value}
        </Typography>
      </Box>

      <Box
        className="mini-icon-box"
        sx={{
          p: "12px",
          backgroundColor: isDark ? "#334155" : "#f1f5f9",
          borderRadius: "12px",
          display: "flex",
          color: trendColor,
          transition: "all 0.2s"
        }}
      >
        {icon}
      </Box>
    </Box>
  );
}