import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Container, Typography, Button, Grid, Card, CardContent, CardMedia, Stack } from "@mui/material";
import Layout from "../components/Layout";

import nataraj from "../assets/images/nataraj.jpg";
import gImg from "../assets/images/g.png";
import lImg from "../assets/images/l.png";
import dance from "../assets/images/dance.png";
import dance1 from "../assets/images/dance1.jpg";
import dance2 from "../assets/images/dance2.jpg";

const classes = [
  { icon: "🩰", title: "Bharatanatyam", desc: "Traditional Classical Dance Training" },
  { icon: "💃", title: "Western Dance", desc: "Modern Dance & Performance" },
  { icon: "🔥", title: "Hip Hop", desc: "Freestyle & Street Dance" },
  { icon: "🎭", title: "Folk Dance", desc: "Indian Cultural Dance" },
];

export default function Home() {
  return (
    <Layout>
      <Box sx={{ position: "relative", height: { xs: 420, md: 600 } }}>
        <Box component="img" src={nataraj} alt="Sathya Rhythm Dance Academy" sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <Box
          sx={{
            position: "absolute", inset: 0, bgcolor: "rgba(0,0,0,0.45)",
            display: "flex", alignItems: "center", justifyContent: "center",
            textAlign: "center", color: "#fff", px: 2,
          }}
        >
          <Box>
            <Typography variant="h3" fontWeight={800} sx={{ mb: 2 }}>
              Welcome to <br /> Sathya Rhythm Dance Academy
            </Typography>
            <Typography variant="h6" sx={{ mb: 1 }}>
              Learn Dance With Perfect Rhythm, Grace &amp; Passion
            </Typography>
            <Typography sx={{ mb: 3 }}>
              We train students of all ages to become confident performers.
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
            <Button component={RouterLink} to="/login" variant="contained" color="secondary" size="large" sx={{ color: "#1a1a1a" }}>
                Join Now
              </Button>
              <Button component={RouterLink} to="/classes" variant="outlined" size="large" sx={{ color: "#fff", borderColor: "#fff" }}>
                View Classes
              </Button>
            </Stack>
          </Box>
        </Box>
      </Box>

      <Container sx={{ py: 8 }}>
        <Typography variant="h4" fontWeight={700} textAlign="center" sx={{ mb: 5 }}>
          Our Dance Classes
        </Typography>
        <Grid container spacing={4}>
          {classes.map((c) => (
            <Grid item xs={12} sm={6} md={3} key={c.title}>
              <Card sx={{ height: "100%", textAlign: "center" }}>
                <CardContent>
                  <Typography variant="h3">{c.icon}</Typography>
                  <Typography variant="h6" sx={{ mt: 1 }}>{c.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{c.desc}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container sx={{ py: 8 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h4" fontWeight={700} gutterBottom>
              About Our Academy
            </Typography>
            <Typography sx={{ mb: 3 }}>
              Sathya Rhythm Dance Academy provides professional dance training with
              experienced instructors. We help students improve confidence,
              creativity and performance skills.
            </Typography>
            <Button component={RouterLink} to="/about" variant="contained" color="primary">
              Read More
            </Button>
          </Grid>
          <Grid item xs={12} md={6} textAlign="center">
            <Box component="img" src={gImg} alt="About the academy" sx={{ width: "100%", borderRadius: 2, boxShadow: 4 }} />
          </Grid>
        </Grid>
      </Container>

      <Box sx={{ bgcolor: "grey.100", py: 8 }}>
        <Container sx={{ textAlign: "center" }}>
          <Typography variant="h4" fontWeight={700} sx={{ mb: 5 }}>
            Our Professional Trainer
          </Typography>
          <Card sx={{ maxWidth: 350, mx: "auto" }}>
            <CardMedia component="img" image={lImg} alt="V.M Vennila" />
            <CardContent>
              <Typography variant="h6">V.M Vennila</Typography>
              <Typography color="text.secondary">Classical &amp; Western Dance Instructor</Typography>
            </CardContent>
          </Card>
        </Container>
      </Box>

      <Container sx={{ py: 8 }}>
        <Typography variant="h4" fontWeight={700} textAlign="center" sx={{ mb: 5 }}>
          Dance Gallery
        </Typography>
        <Grid container spacing={3}>
          {[dance, dance1, dance2].map((img, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Box component="img" src={img} alt={`Gallery ${i + 1}`} sx={{ width: "100%", borderRadius: 2, boxShadow: 3 }} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Layout>
  );
}