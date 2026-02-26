import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../styles/Footer.scss"
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import {  Box,  Container,  Typography,  Link,  Grid,  Stack} from "@mui/material";

function Footer(){
    return (
              <Box component="footer" sx={{ bgcolor: "#f5f5f5" }}>
                <Container sx={{ display: "flex", justifyContent: "space-evenly" , m: 0 }}>
                    {/* Instytucje */}
                    <Grid>
                      <Typography variant="h6" gutterBottom>
                        Instytucje
                      </Typography>
          
                      <Stack spacing={1}>
                        <Typography variant="body2">
                          Katedra Inżynierii Odnawialnych Źródeł Energii:{" "}
                          <Link
                            href="https://wksir.zut.edu.pl/struktura-wydzialu/katedra-inzynierii-odnawialnych-zrodel-energii.html"
                            target="_blank"
                            underline="hover"
                            sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}
                          >
                            ZUT 
                            {/* <OpenInNewIcon fontSize="inherit" /> */}
                          </Link>
                          {" | "}
                          <Link
                            href="https://oze.zut.edu.pl/"
                            target="_blank"
                            underline="hover"
                            sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}
                          >
                            OZE 
                            {/* <OpenInNewIcon fontSize="inherit" /> */}
                          </Link>
                        </Typography>
          
                        <Link
                          href="https://tlimc.szczecin.pl"
                          target="_blank"
                          underline="hover"
                          sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}
                        >
                          Technikum Łączności i Multimediów Cyfrowych w Szczecinie
                           {/* <OpenInNewIcon fontSize="inherit" /> */}
                        </Link>
          
                        <Link
                          href="#"
                          target="_blank"
                          underline="hover"
                          sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}
                        >
                          https://fundacjapge.pl/
                          {/* <OpenInNewIcon fontSize="inherit" /> */}
                        </Link>
                      </Stack>
                    </Grid>
          
                    {/* Logo + kontakt */}
                    <Grid>
                      <Typography variant="h6" gutterBottom>
                        Sponsor
                      </Typography>
          
                      <Stack spacing={2}>
                        <Link href="#" target="_blank">
                          <Box
                            component="img"
                            src={`${import.meta.env.BASE_URL}pge-fundacja.png`}
                            alt="PGE Fundacja"
                            sx={{ maxWidth: 40, objectFit: "fill" }}
                          />
                        </Link>
          
                        <Stack spacing={0.5}>
                          <Link href="mailto:Fundacja.PGE@gkpge.pl" underline="hover">
                            Fundacja.PGE@gkpge.pl
                          </Link>
                          <Link href="tel:+48223401795" underline="hover">
                            +48 (22) 340 17 95
                          </Link>
                        </Stack>
                      </Stack>
                    </Grid>
          
                    {/* Lokalizacja */}
                    <Grid item xs={4}>
                      <Typography variant="h6" gutterBottom>
                        Lokalizacja projektu
                      </Typography>
          
                      <Link href="#" target="_blank" underline="hover" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}>
                        Ul. Pawła VI 1 
                        {/* <OpenInNewIcon fontSize="inherit" /> */}
                      </Link>
                    </Grid>
        
                </Container>
              </Box>
            );
          }
        // <div className="footer">
        //     <div className="container institutions">
        //         <div className="name">Instytucje</div>
        //         <ul className="list">
        //             <li>
        //                 Katedra Inżynierii Odnawialnych Źródeł Energii: 
        //                 <a href="https://wksir.zut.edu.pl/struktura-wydzialu/katedra-inzynierii-odnawialnych-zrodel-energii.html" target="_blank" rel="noopener noreferrer"> ZUT <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>
        //                 {" | "}
        //                 <a href="https://oze.zut.edu.pl/" target="_blank" rel="noopener noreferrer"> OZE <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>
        //             </li>
        //             <li><a href="https://tlimc.szczecin.pl" target="_blank">Technikum Łączności i Multimediów Cyfrowych w Szczecinie <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a></li>
        //             <li><a href="https://fundacjapge.pl/" target="_blank">PGE Fundacja <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a></li>
        //         </ul>
        //     </div>

        //     <div className="container logo">
        //         <div className="name sponsor-label">Sponsorzy:</div>
        //         <div className="logo-and-contact">
        //             <a href="https://fundacjapge.pl/" target="_blank" className="logo-link">
        //                 <img src={`${import.meta.env.BASE_URL}pge-fundacja.png`} alt="PGE Fundacja" className="pge-logo" />
        //             </a>
        //             <div className="contact-info">
        //                 <div><a href="mailto:Fundacja.PGE@gkpge.pl">Fundacja.PGE@gkpge.pl</a></div>
        //                 <div><a href="tel:+48223401795">+48 (22) 340 17 95</a></div>
        //             </div>
        //         </div>
        //     </div>

        //     <div className="container location">
        //         <div className="name">Lokalizacja projektu</div>
        //         <a href="https://www.google.com/maps/dir/?api=1&destination=53.44842,14.52913&fbclid=IwY2xjawNXK4pleHRuA2FlbQIxMABicmlkETE2Z2NtbEZmVnRGaVVwSXo0AR4OUa8S6qlpSPfNRyFudl5gyz4QGdWaSGIv1LlO_34WlIbKEID9cs8HAkxIXA_aem_95pXxw2HEgaivltooYN3Zg" target="_blank">Ul. Pawła VI 1, 71-459 Szczecin <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>
        //     </div>
        // </div>
//     )
// }

export default Footer;