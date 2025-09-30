import { useState } from "react";
import {
  Box,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Typography,
} from "@mui/material";
import PaletteIcon from "@mui/icons-material/Palette";
import { themes } from "../main.jsx";

export default function ThemeSwitcher({ currentThemeKey, onThemeChange }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleThemeSelect = (themeKey) => {
    onThemeChange(themeKey);
    handleClose();
  };

  const getGradient = (color) =>
    `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`;

  return (
    <Box
      sx={{
        position: "fixed",
        top: 16,
        right: 16,
        zIndex: 1000,
      }}
    >
      <IconButton
        onClick={handleClick}
        sx={{
          background: getGradient(themes[currentThemeKey].palette.primary.main),
          color: "white",
          width: 56,
          height: 56,
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          "&:hover": {
            boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
            transform: "scale(1.05)",
          },
          transition: "all 0.3s ease",
        }}
      >
        <PaletteIcon sx={{ fontSize: 28 }} />
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        PaperProps={{
          sx: {
            mt: 1,
            borderRadius: 2,
            minWidth: 220,
            boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
          },
        }}
      >
        <Typography
          variant="caption"
          sx={{
            px: 2,
            py: 1,
            display: "block",
            color: "text.secondary",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: 1,
          }}
        >
          Choose Theme
        </Typography>
        {Object.entries(themes).map(([key, theme]) => (
          <MenuItem
            key={key}
            onClick={() => handleThemeSelect(key)}
            sx={{
              py: 1.5,
              px: 2,
              "&:hover": {
                backgroundColor: "rgba(0,0,0,0.04)",
              },
            }}
          >
            <Stack direction="row" spacing={2} alignItems="center" width="100%">
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: 1.5,
                  background: getGradient(theme.palette.primary.main),
                  boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                  border: currentThemeKey === key ? "3px solid" : "none",
                  borderColor: theme.palette.primary.main,
                  flexShrink: 0,
                }}
              />
              <Typography
                sx={{
                  fontSize: "0.95rem",
                  fontWeight: currentThemeKey === key ? 600 : 400,
                  color:
                    currentThemeKey === key ? "primary.main" : "text.primary",
                }}
              >
                {theme.name}
              </Typography>
            </Stack>
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
}
