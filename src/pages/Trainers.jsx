import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Container, Typography, Grid, Card, CardMedia, CardContent, Button } from "@mui/material";
import Layout from "../components/Layout";

import lImg from "../assets/images/l.png";
import hipTrainer from "../assets/images/hip-trainer.png";
import arun from "../assets/images/arun.png";

const trainers = [
  { img: lImg, name: "V.M. Vennila", role: "Bharatanatyam & Western Dance Instructor", color: "error.main", bio: "12+ years of teaching experience in Bharatanatyam, Western Dance, and stage choreography. Passionate about helping students build confidence and creativity." },
  { img: hipTrainer, name: "R. Priya", role: "Hip Hop Instructor", color: "primary.main", bio: "Professional Hip Hop dancer with experience in freestyle, locking, popping, and national dance competitions." },
  { img: arun, name: "K. Arun", role: "Folk Dance Instructor", color: "success.main", bio: "Expert in Tamil folk dance forms including Karagattam, Oyilattam, and Kummi with over 10 years of performance experience." },
];

const why = [
  { icon: "🏆", title: "Experienced Faculty", desc: "Certified dance professionals with years of experience." },
  { icon: "🎭", title: "Stage Performance", desc: "Regular performances and cultural events." },
  { icon: "👨‍🎓", title: "Personal Guidance", desc: "Individual attention for every student." },
  { icon: "⭐", title: "Creative Learning", desc: "Fun, energetic, and interactive dance sessions." },
];

export default function Trainers() {
  return (
    <Layout>
      <Box sx={{ bgcolor: "#1a1a1a", color: "#fff", textAlign: "center", py: 8 }}>
        <Container>
          <Typography variant="h3" fontWeight={800}>Meet Our Professional Trainers</Typography>
          <Typography variant="h6" sx={{ mt: 1, opacity: 0.85 }}>
            Learn from experienced and passionate dance instructors.
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {trainers.map((t) => (
            <Grid item xs={12} sm={6} md={4} key={t.name}>
              <Card sx={{ height: "100%" }}>
                <CardMedia component="img" height="320" image={t.img} alt={t.name} sx={{ objectFit: "cover" }} />
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography variant="h6">{t.name}</Typography>
                  <Typography variant="subtitle2" sx={{ color: t.color, mb: 1 }}>{t.role}</Typography>
                  <Typography variant="body2" color="text.secondary">{t.bio}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ bgcolor: "grey.100", py: 8 }}>
        <Container>
          <Typography variant="h4" fontWeight={700} textAlign="center" sx={{ mb: 5 }}>
            Why Learn With Our Trainers?
          </Typography>
          <Grid container spacing={4} textAlign="center">
            {why.map((w) => (
              <Grid item xs={12} sm={6} md={3} key={w.title}>
                <Typography variant="h3">{w.icon}</Typography>
                <Typography variant="subtitle1" sx={{ mt: 1 }}>{w.title}</Typography>
                <Typography variant="body2" color="text.secondary">{w.desc}</Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Container sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Start Learning From Our Experts
        </Typography>
        <Typography sx={{ mb: 4 }}>
          Join our academy and train with experienced dance professionals.
        </Typography>
        <Button component={RouterLink} to="/login" variant="contained" color="primary" size="large">
          Join Now
        </Button>
      </Container>
    </Layout>
  );
}