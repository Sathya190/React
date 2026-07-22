import React, { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  Checkbox,
  FormControlLabel,
  Link as MuiLink,
  Stack,
} from "@mui/material";
import Layout from "../components/Layout";
import { saveLoggedInUser } from "../utils/storage";
import nataraj from "../assets/images/nataraj.jpg";

export default function Signup() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");

    // Simple validation
    if (!formData.fullName || !formData.email || !formData.password) {
      setError("Please fill in all required fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!formData.agreeToTerms) {
      setError("You must agree to the terms and conditions.");
      return;
    }

    // Save registered user details
    saveLoggedInUser({
      name: formData.fullName,
      email: formData.email,
      role: "student",
    });

    // Navigate to dashboard upon successful signup
    navigate("/dashboard");
  };

  return (
    <Layout>
      <Box
        sx={{
          position: "relative",
          minHeight: "90vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          py: 4,
        }}
      >
        {/* Background image */}
        <Box
          component="img"
          src={nataraj}
          alt="Sathya Rhythm Dance Academy"
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        {/* Dark overlay */}
        <Box
          sx={{ position: "absolute", inset: 0, bgcolor: "rgba(20,15,10,0.55)" }}
        />

        {/* Signup Card */}
        <Container maxWidth="xs" sx={{ position: "relative", zIndex: 1 }}>
          <Paper
            elevation={10}
            sx={{
              p: 4,
              borderRadius: 3,
              bgcolor: "rgba(255,255,255,0.96)",
            }}
          >
            <Typography variant="h4" fontWeight={800} textAlign="center">
              Create an Account
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              textAlign="center"
              sx={{ mb: 3 }}
            >
              Start your dance journey with Sathya Rhythm
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSignup} noValidate>
              <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                Full Name
              </Typography>
              <TextField
                fullWidth
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                sx={{ mb: 2 }}
              />

              <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                Email address
              </Typography>
              <TextField
                fullWidth
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                sx={{ mb: 2 }}
              />

              <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                Password
              </Typography>
              <TextField
                fullWidth
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                sx={{ mb: 2 }}
              />

              <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                Confirm Password
              </Typography>
              <TextField
                fullWidth
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                sx={{ mb: 2 }}
              />

              <FormControlLabel
                control={
                  <Checkbox
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleChange}
                    size="small"
                  />
                }
                label={
                  <Typography variant="body2">
                    I agree to the Terms & Conditions
                  </Typography>
                }
                sx={{ mb: 2 }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                color="secondary"
                size="large"
                sx={{ color: "#1a1a1a", fontWeight: 700, py: 1.3, mb: 2 }}
              >
                Sign Up
              </Button>

              <Typography variant="body2" sx={{ textAlign: "center" }}>
                Already have an account?{" "}
                <MuiLink component={RouterLink} to="/login" color="secondary">
                  Login here
                </MuiLink>
              </Typography>
            </Box>
          </Paper>
        </Container>
      </Box>
    </Layout>
  );
}