import React, { useState, useEffect } from "react";
import { Box, Button, Typography, Avatar, IconButton, Menu, MenuItem } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { AccountCircle, Logout, Notifications } from "@mui/icons-material";

const Navbar = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [userInfo, setUserInfo] = useState(null);

  const isLoggedIn = !!Cookies.get("token");

  useEffect(() => {
    if (isLoggedIn) {
      setUserInfo({
        name: Cookies.get("name"),
        image: Cookies.get("image"),
      });
    }
  }, [isLoggedIn]);

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    Cookies.remove("token");
    Cookies.remove("name");
    Cookies.remove("image");
    navigate("/login");
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        p: 2,
        bgcolor: "#1976d2",
        color: "#fff",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Typography variant="h6" sx={{ fontWeight: "bold", letterSpacing: 1 }}>
          ExpenseTracker
        </Typography>
      </Box>

      <Box sx={{ display: "flex", gap: 3 }}>
        <Button onClick={() => navigate("/dashboard")} sx={{ color: "#fff", textTransform: "none" }}>
          Dashboard
        </Button>
        <Button onClick={() => navigate("/reports")} sx={{ color: "#fff", textTransform: "none" }}>
          Reports
        </Button>
        <Button onClick={() => navigate("/settings")} sx={{ color: "#fff", textTransform: "none" }}>
          Settings
        </Button>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <IconButton onClick={() => console.log("Notifications clicked")} sx={{ color: "#fff" }}>
          <Notifications />
        </IconButton>

        {isLoggedIn ? (
          <>
            <Avatar
              alt={userInfo?.name}
              src={userInfo?.image}
              sx={{ cursor: "pointer" }}
              onClick={handleMenuClick}
            />
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleCloseMenu}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
            >
              <MenuItem onClick={() => navigate("/profile")}>Profile</MenuItem>
              <MenuItem onClick={handleLogout}>Want To Logout?</MenuItem>
            </Menu>
          </>
        ) : (
          <Button variant="outlined" sx={{ color: "#fff", borderColor: "#fff" }} onClick={() => navigate("/login")}>
            Login
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default Navbar;
