import React, { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Link as MuiLink,
  Grid,
  Alert,
} from "@mui/material";
import Layout from "../components/Layout";
import { saveSignup } from "../utils/storage";
import nataraj from "../assets/images/nataraj.jpg";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  agree: false,
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[6-9][0-9]{9}$/;

export default function Signup() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const validate = () => {
    const newErrors = {};
    if (form.firstName.trim().length < 2) newErrors.firstName = "Enter a valid first name";
    if (form.lastName.trim().length < 1) newErrors.lastName = "Enter a valid last name";
    if (!emailRegex.test(form.email.trim())) newErrors.email = "Enter a valid email address";
    if (!phoneRegex.test(form.phone.trim())) newErrors.phone = "Enter a valid 10 digit phone number";
    if (form.password.length < 4) newErrors.password = "Password must be at least 4 characters";
    if (form.confirmPassword !== form.password) newErrors.confirmPassword = "Passwords do not match";
    if (!form.agree) newErrors.agree = "You must agree to the terms and conditions";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Saved to localStorage -> sra_signups (visible in DevTools -> Application -> Local Storage)
    saveSignup(form);

    navigate("/login");
  };

  return (
    <Layout>
      <Box sx={{ display: { xs: "block", md: "flex" }, minHeight: "90vh" }}>
        {/* Left image */}
        <Box
          sx={{
            display: { xs: "none", md: "block" },
            flex: 1,
            backgroundImage: `url(${nataraj})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Form panel */}
        <Box
          sx={{
            flex: { md: 1.3 },
            bgcolor: "grey.100",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            py: 6,
            px: 2,
          }}
        >
          <Container maxWidth="sm">
            <Typography variant="h4" fontWeight={800} textAlign="center">
              Create an Account
            </Typography>
            <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mb: 4 }}>
              Join Sathya Rhythm and start your dance journey
            </Typography>

            {errors.agree && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {errors.agree}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" sx={{ mb: 0.5 }}>First Name</Typography>
                  <TextField
                    fullWidth
                    name="firstName"
                    placeholder="Enter first name"
                    value={form.firstName}
                    onChange={handleChange}
                    error={!!errors.firstName}
                    helperText={errors.firstName}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" sx={{ mb: 0.5 }}>Last Name</Typography>
                  <TextField
                    fullWidth
                    name="lastName"
                    placeholder="Enter last name"
                    value={form.lastName}
                    onChange={handleChange}
                    error={!!errors.lastName}
                    helperText={errors.lastName}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ mb: 0.5 }}>Email address</Typography>
                  <TextField
                    fullWidth
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                    error={!!errors.email}
                    helperText={errors.email}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ mb: 0.5 }}>Phone Number</Typography>
                  <TextField
                    fullWidth
                    type="tel"
                    name="phone"
                    placeholder="Enter phone number"
                    value={form.phone}
                    onChange={handleChange}
                    error={!!errors.phone}
                    helperText={errors.phone}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ mb: 0.5 }}>Password</Typography>
                  <TextField
                    fullWidth
                    type="password"
                    name="password"
                    placeholder="Create a password"
                    value={form.password}
                    onChange={handleChange}
                    error={!!errors.password}
                    helperText={errors.password}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ mb: 0.5 }}>Confirm Password</Typography>
                  <TextField
                    fullWidth
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    error={!!errors.confirmPassword}
                    helperText={errors.confirmPassword}
                  />
                </Grid>

                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        name="agree"
                        checked={form.agree}
                        onChange={handleChange}
                      />
                    }
                    label={
                      <Typography variant="body2">
                        I agree to the terms and conditions
                      </Typography>
                    }
                  />
                </Grid>

                <Grid item xs={12}>
                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    color="secondary"
                    size="large"
                    sx={{ color: "#1a1a1a", fontWeight: 700, py: 1.3 }}
                  >
                    Sign Up
                  </Button>
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="body2" textAlign="center">
                    Already have an account?{" "}
                    <MuiLink component={RouterLink} to="/login" underline="hover">
                      Login here
                    </MuiLink>
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          </Container>
        </Box>

        {/* Right image */}
        <Box
          sx={{
            display: { xs: "none", md: "block" },
            flex: 1,
            backgroundImage: `url(${nataraj})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </Box>
    </Layout>
  );
}