import React from 'react';
import { TextField, useTheme } from '@mui/material';

const Input = React.forwardRef(({
  label,
  type = 'text',
  name,
  error,
  helperText,
  placeholder,
  slotProps,
  ...props
}, ref) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <TextField
      fullWidth
      size="small"
      label={label}
      type={type}
      name={name}
      inputRef={ref}
      placeholder={placeholder}
      variant="outlined"
      error={error}
      helperText={helperText}
      sx={{
        backgroundColor: "transparent",
        "& .MuiOutlinedInput-root": {
          backgroundColor: isDark ? "#1e293b" : "#ffffff",
          color: theme.palette.text.primary,
          borderRadius: "8px",
          position: "relative",
          "& fieldset": {
            borderColor: isDark ? "#334155" : "#cbd5e1",
          },
          "&:hover fieldset": {
            borderColor: "#6366f1",
          },
          "&.Mui-focused fieldset": {
            borderColor: "#6366f1",
          },
        },
        "& .MuiInputBase-input": {
          color: theme.palette.text.primary,
          "&::placeholder": {
            color: theme.palette.text.secondary,
            opacity: 0.7,
          },
        },
        "& .MuiInputAdornment-root": {
          zIndex: 5,
          color: isDark ? "#94a3b8" : "#64748b",
        },
        "& .MuiSvgIcon-root": {
          color: isDark ? "#94a3b8" : "#64748b",
        },
      }}
      slotProps={slotProps}
      {...props}
    />
  );
});

export default Input