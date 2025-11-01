import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button, Stack, TextField, Typography, Box, Paper, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import { CheckCircle } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toastAlert } from "../../utils";
import { apiEndPoints } from "../../constant/apiEndPoints";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const features = ["Add income and expense", "Track monthly and yearly progress", "Stay financially healthy"];

const Signup = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm({
    mode: "onChange",
    defaultValues: { fullName: "", email: "", password: "" },
  });

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const api = `${import.meta.env.VITE_BASE_URL}${apiEndPoints.registerUser}`;
      const response = await axios.post(api, data);

      if (!response.data.status) {
        toastAlert({ type: "error", message: response.data.message || "Signup error" });
        setLoading(false);
        return;
      }

      toastAlert({ type: "success", message: response.data.message || "Signup Success" });
      setLoading(false);
      navigate("/login");
    } catch (error) {
      setLoading(false);
      toastAlert({ type: "error", message: error.response?.data?.message || "Signup error" });
    }
  };

  return (
    <Box display="flex" minHeight="100vh" sx={{ backgroundColor: "#f5f7fa", flexDirection: { xs: "column", md: "row" } }}>
      {/* Left Side - Illustration & Text */}
      <Box flex={1} display="flex" flexDirection="column" justifyContent="center" alignItems="center" sx={{ background: "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)", color: "#fff", p: 4 }}>
        <Typography variant="h4" fontWeight={700} mb={2} textAlign="center">
          Join Us Today
        </Typography>
        <Typography variant="body1" textAlign="center" mb={4}>
          Start your journey to financial freedom. Sign up now!
        </Typography>
        <Box component="img" src="signupbgimage.png" alt="Finance illustration" sx={{ maxWidth: "80%", height: "auto" }} />
      </Box>

      {/* Right Side - Form */}
      <Box flex={1} display="flex" justifyContent="center" alignItems="center" p={4}>
        <Paper elevation={3} sx={{ width: { xs: "90%", md: 360 }, p: 4, borderRadius: 3 }}>
                    <Typography variant="h5" mb={3} fontWeight={700} color="primary">
                      Signup
                    </Typography>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <Stack spacing={3}>
              <Controller
                name="fullName"
                control={control}
                rules={{ required: "Full name is required" }}
                render={({ field }) => <TextField {...field} label="Full Name" fullWidth error={!!errors.fullName} helperText={errors.fullName?.message} />}
              />

              <Controller
                name="email"
                control={control}
                rules={{ required: "Email is required", pattern: { value: emailPattern, message: "Invalid email" } }}
                render={({ field }) => <TextField {...field} label="Email" type="email" fullWidth error={!!errors.email} helperText={errors.email?.message} />}
              />

              <Controller
                name="password"
                control={control}
                rules={{ required: "Password is required", minLength: { value: 8, message: "Min 8 characters" } }}
                render={({ field }) => <TextField {...field} label="Password" type="password" fullWidth error={!!errors.password} helperText={errors.password?.message} />}
              />

              <Button type="submit" variant="contained" size="large" disabled={loading} sx={{ borderRadius: 3, py: 1.5, background: "linear-gradient(90deg, #d32f2f, #f44336)", "&:hover": { background: "linear-gradient(90deg, #c62828, #e53935)" } }}>
                {loading ? "Signing up..." : "Sign Up"}
              </Button>
            </Stack>
          </form>

          <Box mt={3}>
            <Typography variant="body2">
              Already have an account?{" "}
              <Link to="/login" style={{ color: "#1976d2", fontWeight: 600 }}>
                Log in
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
};

export default Signup;
