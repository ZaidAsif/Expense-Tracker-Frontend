import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button, Stack, TextField, Typography, Box, Paper } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import { toastAlert } from "../../utils";
import { apiEndPoints } from "../../constant/apiEndPoints";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm({
    mode: "onChange",
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const api = `${import.meta.env.VITE_BASE_URL}${apiEndPoints.login}`;
      const response = await axios.post(api, data);

      if (!response.data.status) {
        return toastAlert({ type: "error", message: response.data.message || "Invalid email or password" });
      }

      toastAlert({ type: "success", message: "Login Successful!" });
      Cookies.set("token", response.data.token);
      Cookies.set("name", response.data.data.fullName);
      Cookies.set("image", response.data?.data?.profileImageUrl || "");
      navigate("/dashboard");
    } catch (error) {
      toastAlert({ type: "error", message: error.response?.data?.message || "Login failed" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box display="flex" minHeight="100vh" sx={{ backgroundColor: "#f5f7fa", flexDirection: { xs: "column", md: "row" } }}>
      {/* Left Side - Illustration & Text */}
      <Box flex={1} display="flex" flexDirection="column" justifyContent="center" alignItems="center" sx={{ background: "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)", color: "#fff", p: 4 }}>
        <Typography variant="h4" fontWeight={700} mb={2} textAlign="center">
          Welcome Back
        </Typography>
        <Typography variant="body1" textAlign="center" mb={4}>
          Track your spending, manage your budget, and stay financially healthy.
        </Typography>
        <Box component="img" src="loginbgimage.png" alt="Finance illustration" sx={{ maxWidth: "80%", height: "auto" }} />
      </Box>

      {/* Right Side - Form */}
      <Box flex={1} display="flex" justifyContent="center" alignItems="center" p={4}>
        <Paper elevation={3} sx={{ width: { xs: "90%", md: 360 }, p: 4, borderRadius: 3 }}>
          <Typography variant="h5" mb={3} fontWeight={700} color="primary">
            Login
          </Typography>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <Stack spacing={2}>
              <Controller
                name="email"
                control={control}
                rules={{ required: "Email is required", pattern: { value: emailPattern, message: "Enter a valid email address" } }}
                render={({ field }) => (
                  <TextField {...field} label="Email" type="email" fullWidth error={!!errors.email} helperText={errors.email?.message} />
                )}
              />

              <Controller
                name="password"
                control={control}
                rules={{ required: "Password is required", minLength: { value: 8, message: "Password must be at least 8 characters long" } }}
                render={({ field }) => (
                  <TextField {...field} label="Password" type="password" fullWidth error={!!errors.password} helperText={errors.password?.message} />
                )}
              />

              <Button type="submit" variant="contained" size="large" disabled={loading} sx={{ borderRadius: 3, py: 1.5, background: "linear-gradient(90deg, #d32f2f, #f44336)", "&:hover": { background: "linear-gradient(90deg, #c62828, #e53935)" } }}>
                {loading ? "Logging in..." : "Login"}
              </Button>

              <Box mt={1}>
                <Typography variant="body2">
                  Don’t have an account?{" "}
                  <Link to="/signup" style={{ color: "#1976d2", textDecoration: "none" }}>
                    Sign up
                  </Link>
                </Typography>
              </Box>
            </Stack>
          </form>
        </Paper>
      </Box>
    </Box>
  );
};

export default Login;
