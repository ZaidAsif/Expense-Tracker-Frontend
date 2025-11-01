import React, { useState, useEffect } from "react";
import { AppBar, Toolbar, IconButton, Typography, Avatar, Menu, MenuItem, Box, Tooltip } from "@mui/material";
import { FiMenu, FiUser, FiLogOut, FiSettings } from "react-icons/fi";
import Cookies from "js-cookie";
import { Link, useNavigate } from "react-router-dom";

export default function AppHeader({ sidebarOpen, setSidebarOpen, pageTitle }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();
  const userName = Cookies.get("name");
  const userImage = Cookies.get("image");

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    Cookies.remove("token");
    Cookies.remove("name");
    Cookies.remove("image");
    navigate("/login");
  };

  return (
    <AppBar
      position="sticky"
      elevation={2}
      sx={{
        bgcolor: "#fff",
        color: "#333",
        borderBottom: "1px solid #e0e0e0",
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", px: { xs: 2, md: 4 } }}>
        
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <IconButton
            onClick={() => setSidebarOpen(!sidebarOpen)}
            sx={{ display: { lg: "none" }, color: "#1976d2" }}
            aria-label="Toggle sidebar"
          >
            <FiMenu size={22} />
          </IconButton>

          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              textDecoration: "none",
              fontWeight: 700,
              color: "#1976d2",
            }}
          >
            {pageTitle || "Dashboard"}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {userName && (
            <Typography sx={{ fontWeight: 500, display: { xs: "none", sm: "block" } }}>
              {userName}
            </Typography>
          )}

          <Tooltip title="Account settings">
            <IconButton onClick={handleMenuOpen} sx={{ p: 0 }}>
              {userImage ? (
                <Avatar alt={userName} src={userImage} sx={{ width: 38, height: 38 }} />
              ) : (
                <Avatar sx={{ bgcolor: "#1976d2", width: 38, height: 38, color: "#fff" }}>
                  <FiUser size={20} />
                </Avatar>
              )}
            </IconButton>
          </Tooltip>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
            PaperProps={{
              sx: { minWidth: 160, borderRadius: 2, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" },
            }}
          >
            <MenuItem onClick={() => { handleMenuClose(); navigate("/profile"); }}>
              <FiUser style={{ marginRight: 8 }} /> Profile
            </MenuItem>
            <MenuItem onClick={() => { handleLogout(); handleMenuClose(); }}>
              <FiLogOut style={{ marginRight: 8 }} /> Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
