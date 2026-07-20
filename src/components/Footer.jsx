import React from "react";
import { Box, Typography, Container } from "@mui/material";

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: "#1a1a1a", color: "#fff", textAlign: "center", py: 4, mt: "auto" }}>
      <Container>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          Sathya Rhythm Dance Academy
        </Typography>
        <Typography variant="body2">📞 +91 98765 43210</Typography>
        <Typography variant="body2">✉ rhythmacademy@gmail.com</Typography>
        <Typography variant="body2" sx={{ mt: 1, opacity: 0.8 }}>
          © 2026 Sathya Rhythm Dance Academy. All Rights Reserved.
        </Typography>
      </Container>
    </Box>
  );
}