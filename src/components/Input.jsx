import React from 'react';
import { TextField } from '@mui/material';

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
          backgroundColor: "#ffffff",
          borderRadius: "4px",
          position: "relative",
        },
        "& .MuiInputAdornment-root": {
          zIndex: 5,
        },
      }}
      slotProps={slotProps}
      {...props}
    />
  );
});

export default Input