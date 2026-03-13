import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

import React from 'react';
import { Box, Container, Grid, Typography, Link, Divider } from '@mui/material';
import { LocationOn, Science, Language } from '@mui/icons-material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        color: 'white',
        py: 2,
        mt: 'auto',
        border: "none",
        borderTop: '2px dashed',
        borderColor: 'rgb(50,50,50,0.5)'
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
              <Link href="/pompy-ciepla" color="inherit" underline="hover">Pompy Ciepła i Geotermia</Link>
              <Link href="/magazyny-energii" color="inherit" underline="hover">Magazynowanie Energii</Link>
            </Box>
          </Grid>

          {/* Kolumna 2: Partnerzy (Linki zewnętrzne) */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Language fontSize="small" /> Współpraca
            </Typography>
            <Box component="nav" sx={{ display: 'flex', flexDirection: 'column' }}>
              <Link href="https://wksir.zut.edu.pl/struktura-wydzialu/katedra-inzynierii-odnawialnych-zrodel-energii.html" target="_blank" color="inherit" underline="hover">Katedra Inżynierii Odnawialnych Źródeł Energii</Link>
              <Link href="https://tlimc.szczecin.pl" target="_blank" color="inherit" underline="hover">Technikum Łączności i Multimediów Cyfrowych w Szczecinie</Link>
              <Link href="https://ministerstwo.pl" target="_blank" color="inherit" underline="hover">Ministerstwo Klimatu i Środowiska</Link>
            </Box>
          </Grid>

          {/* Kolumna 3: Lokalizacja */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <LocationOn fontSize="small" /> Lokalizacja Ośrodka
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Centrum Badawcze OZE<br />
              ul. Technologiczna 15, Laboratorium B-4<br />
              00-001 Warszawa
            </Typography>
            <Typography variant="body2" sx={{ mt: 1, fontWeight: 'bold' }}>
              Kontakt: kontakt@oze-badania.pl
            </Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 1, bgcolor: 'rgba(255,255,255,0.2)' }} />

        {/* Prawa autorskie */}
        <Typography variant="body2" align="center" sx={{ opacity: 0.7 }}>
          {'© '} {new Date().getFullYear()} Platforma Edukacyjno-Badawcza OZE. Wszelkie prawa zastrzeżone.
        </Typography>
      </Container>
    </Box>
  );
};

// function Footer(){
//     return (
//               <Box component="footer">
//                 <Container sx={{ display: "flex", justifyContent: "space-evenly" , m: 0 }}>
//                     <Grid>
//                         <Typography variant="caption">
//                             <strong>Instytucje</strong>
//                         </Typography>
          
//                       <Stack spacing={0.5} direction="column" sx={{ justifyContent: "flex-start", alignItems: "stretch" }}>
//                         <Typography variant="body2">
//                           Katedra Inżynierii Odnawialnych Źródeł Energii:{" "}
//                           <Link href="https://wksir.zut.edu.pl/struktura-wydzialu/katedra-inzynierii-odnawialnych-zrodel-energii.html" target="_blank" underline="hover" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}>
//                             ZUT 
//                             {/* <OpenInNewIcon fontSize="inherit" /> */}
//                           </Link>
//                           {" | "}
//                           <Link href="https://oze.zut.edu.pl/" target="_blank" underline="hover" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}>OZE {/* <OpenInNewIcon fontSize="inherit" /> */}</Link>
//                         </Typography>
          
//                         <Link
//                           href="https://tlimc.szczecin.pl"
//                           target="_blank"
//                           underline="hover"
//                           sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}
//                         >
//                           Technikum Łączności i Multimediów Cyfrowych w Szczecinie
//                            {/* <OpenInNewIcon fontSize="inherit" /> */}
//                         </Link>
          
//                         <Link
//                           href="#"
//                           target="_blank"
//                           underline="hover"
//                           sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}
//                         >
//                           https://fundacjapge.pl/
//                           {/* <OpenInNewIcon fontSize="inherit" /> */}
//                         </Link>
//                       </Stack>
//                     </Grid>
          
//                     {/* Logo + kontakt */}
//                     <Grid>
//                         <Typography variant="caption">
//                             <strong>Sponsor</strong>
//                         </Typography>
          
//                       <Stack spacing={2}>
//                         <Link href="#" target="_blank">
//                           <Box
//                             component="img"
//                             src={`${import.meta.env.BASE_URL}pge-fundacja.png`}
//                             alt="PGE Fundacja"
//                             sx={{ maxWidth: 40, objectFit: "fill" }}
//                           />
//                         </Link>
          
//                         <Stack spacing={0.5}>
//                           <Link href="mailto:Fundacja.PGE@gkpge.pl" underline="hover">
//                             Fundacja.PGE@gkpge.pl
//                           </Link>
//                           <Link href="tel:+48223401795" underline="hover">
//                             +48 (22) 340 17 95
//                           </Link>
//                         </Stack>
//                       </Stack>
//                     </Grid>
          
//                     {/* Lokalizacja */}
//                     <Grid item xs={4}>
//                         <Typography variant="caption">
//                             <strong>Lokalizacja Projektu</strong>
//                         </Typography>
          
//                       <Link href="#" target="_blank" underline="hover" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}>
//                         Ul. Pawła VI 1 
//                         {/* <OpenInNewIcon fontSize="inherit" /> */}
//                       </Link>
//                     </Grid>
        
//                 </Container>
//               </Box>
//             );
//           }

export default Footer;