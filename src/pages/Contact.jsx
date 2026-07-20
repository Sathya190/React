import React, { useState } from "react";
import {
  Box, Container, Typography, Grid, Card, CardContent, TextField,
  MenuItem, Button, Divider, Alert, Snackbar,
} from "@mui/material";
import Layout from "../components/Layout";
import { saveContactMessage } from "../utils/storage";

const danceClasses = ["Bharatanatyam", "Western Dance", "Hip Hop", "Folk Dance"];
const initialForm = { name: "", email: "", phone: "", danceClass: "", message: "" };
const nameRegex = /^[A-Za-z ]{3,}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[6-9][0-9]{9}$/;

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const newErrors = {};
    if (!nameRegex.test(form.name.trim())) newErrors.name = "Enter a valid name (letters only, min 3 chars)";
    if (!emailRegex.test(form.email.trim())) newErrors.email = "Enter a valid email address";
    if (!phoneRegex.test(form.phone.trim())) newErrors.phone = "Enter a valid 10 digit phone number";
    if (!form.danceClass) newErrors.danceClass = "Please select a dance class";
    if (form.message.trim().length < 10) newErrors.message = "Message must contain minimum 10 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    saveContactMessage(form); // localStorage -> sra_contact_messages
    setSnackbar({ open: true, message: `Thank you ${form.name}! Your message has been sent successfully.`, severity: "success" });
    setForm(initialForm);
    setErrors({});
  };

  const handleReset = () => { setForm(initialForm); setErrors({}); };

  return (
    <Layout>
      <Box sx={{ bgcolor: "#1a1a1a", color: "#fff", textAlign: "center", py: 8 }}>
        <Container>
          <Typography variant="h3" fontWeight={800}>Contact Us</Typography>
          <Typography variant="h6" sx={{ mt: 1, opacity: 0.85 }}>We'd love to hear from you.</Typography>
        </Container>
      </Box>

      <Container sx={{ py: 8 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} lg={7}>
            <Card>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" fontWeight={700} sx={{ mb: 3 }}>Send us a Message</Typography>
                <Box component="form" onSubmit={handleSubmit} noValidate>
                  <TextField fullWidth label="Full Name" name="name" placeholder="Enter your name" value={form.name} onChange={handleChange} error={!!errors.name} helperText={errors.name} sx={{ mb: 3 }} />
                  <TextField fullWidth type="email" label="Email Address" name="email" placeholder="Enter your email" value={form.email} onChange={handleChange} error={!!errors.email} helperText={errors.email} sx={{ mb: 3 }} />
                  <TextField fullWidth type="tel" label="Phone Number" name="phone" placeholder="Enter your phone number" value={form.phone} onChange={handleChange} error={!!errors.phone} helperText={errors.phone} sx={{ mb: 3 }} />
                  <TextField fullWidth select label="Dance Class" name="danceClass" value={form.danceClass} onChange={handleChange} error={!!errors.danceClass} helperText={errors.danceClass} sx={{ mb: 3 }}>
                    <MenuItem value="">Select Class</MenuItem>
                    {danceClasses.map((c) => (<MenuItem key={c} value={c}>{c}</MenuItem>))}
                  </TextField>
                  <TextField fullWidth multiline rows={5} label="Message" name="message" placeholder="Type your message" value={form.message} onChange={handleChange} error={!!errors.message} helperText={errors.message} sx={{ mb: 3 }} />
                  <Button type="submit" variant="contained" color="primary" sx={{ mr: 2 }}>Send Message</Button>
                  <Button type="button" variant="outlined" color="inherit" onClick={handleReset}>Reset</Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} lg={5}>
            <Card sx={{ height: "100%" }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" fontWeight={700} sx={{ mb: 3 }}>Contact Information</Typography>
                <Typography sx={{ mb: 1 }}><strong>🏫 Academy</strong><br />Sathya Rhythm Dance Academy</Typography>
                <Divider sx={{ my: 2 }} />
                <Typography sx={{ mb: 1 }}><strong>📍 Address</strong><br />No.25, Anna Nagar,<br />Madurai, Tamil Nadu</Typography>
                <Divider sx={{ my: 2 }} />
                <Typography sx={{ mb: 1 }}><strong>📞 Phone</strong><br />+91 98765 43210</Typography>
                <Divider sx={{ my: 2 }} />
                <Typography sx={{ mb: 1 }}><strong>✉ Email</strong><br />rhythm@gmail.com</Typography>
                <Divider sx={{ my: 2 }} />
                <Typography><strong>🕒 Working Hours</strong><br />Monday - Saturday<br />9:00 AM - 8:00 PM</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      <Container sx={{ pb: 8 }}>
        <Typography variant="h5" fontWeight={700} textAlign="center" sx={{ mb: 3 }}>Our Location</Typography>
        <Card>
          <Box sx={{ position: "relative", pt: "40%" }}>
            <Box component="iframe" src="https://www.google.com/maps?q=Madurai&output=embed" title="Academy location" loading="lazy" sx={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0 }} />
          </Box>
        </Card>
      </Container>

      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: "top", horizontal: "center" }}>
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>{snackbar.message}</Alert>
      </Snackbar>
    </Layout>
  );
}