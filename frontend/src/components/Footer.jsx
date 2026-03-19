import React, { useState } from 'react';
import { Box, Container, Grid, Typography, Link, Divider, Button, Slide, Paper, IconButton } from '@mui/material';
import { LocationOn, Science, Language } from '@mui/icons-material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

const Footer = () => {
  const [open, setOpen] = useState(true);

  const toggleFooter = () => {
    setOpen((prev) => !prev);
  };
  return (
    <Box
      component="footer"
      sx={{
        color: "rgb(67,67,67)",
        py: 2,
        mt: 'auto',
        border: "none",
        borderTop: '2px dashed',
        borderColor: 'rgb(50,50,50,0.5)',
        ":focus": "none",
        // position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1300
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={4} sx={{justifyContent: "space-between"}}>
          
          {/* Kolumna 1: Urządzenia OZE (Podstrony) */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Science fontSize="small" /> Infrastruktura Badawcza
            </Typography>
            <Box component="nav" sx={{ display: 'flex', flexDirection: 'column' }}>
              <Link href="/panele-fotowoltaiczne" color="inherit" underline="hover">Systemy Fotowoltaiczne</Link>
              <Link href="/turbiny-wiatrowe" color="inherit" underline="hover">Mikroturbiny Wiatrowe</Link>
            </Box>
          </Grid>

          {/* Kolumna 2: Partnerzy (Linki zewnętrzne) */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Language fontSize="small" /> Współpraca
            </Typography>
            <Box component="nav" sx={{ display: 'flex', flexDirection: 'column' }}>
              <Box>
                Katedra Inżynierii Odnawialnych Źródeł Energii 
                <Link href="https://wksir.zut.edu.pl/struktura-wydzialu/katedra-inzynierii-odnawialnych-zrodel-energii.html" target="_blank" color="inherit" underline="hover"> ZUT <OpenInNewIcon fontSize="inherit" /></Link> | <Link href="https://oze.zut.edu.pl/" target="_blank" color="inherit" underline="hover">OZE <OpenInNewIcon fontSize="inherit" /></Link>
              </Box>
              <Link href="https://tlimc.szczecin.pl" target="_blank" color="inherit" underline="hover">Technikum Łączności i Multimediów Cyfrowych w Szczecinie</Link>
            </Box>
          </Grid>

          {/* Kolumna 3: Lokalizacja */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <LocationOn fontSize="small" /> Lokalizacja Ośrodka
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Katedra Inżynierii Odnawialnych Źródeł Energii<br />
              ul. Pawła VI 1<br />
              Szczecin
            </Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 1, bgcolor: 'rgba(255,255,255,0.2)' }} />

        {/* Prawa autorskie */}
        <Typography variant="body2" align="center" sx={{ opacity: 0.7 }}>
          {new Date().getFullYear()} Platforma Edukacyjno-Badawcza OZE.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;