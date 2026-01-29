import { NavLink } from "react-router-dom"
import "../styles/Header.scss"
import { DarkModeToggle } from "./DarkModeToggle"
import { AppBar, Box, Button, Container, Toolbar, Stack, Typography } from "@mui/material"


function Header({tabs}) {
    return (
        <div className="header">
            {/* <div className="header-left">
                <div className="logos">
                    <a href="https://oze.zut.edu.pl/" target="_blank" className="logo-link" rel="noopener noreferrer">
                        <img src={`${import.meta.env.BASE_URL}kioze-logo.png`} alt="Katedra Inżynierii Odnawialnych Źródeł Energii" className="header-logo" />
                    </a>
                </div>
                <div className="name">
                    <div className="siteName">IoT Platforma Edu-Badawcza</div>
                    <div className="school">Katedra Inżynierii Odnawialnych Źródeł Energii</div>
                    <div className="school">Technikum Łączności i Multimediów Cyfrowych w Szczecinie</div>
                </div>
            </div>
            <nav>
                {tabs.map((tab, key) => (<NavLink key={key} className={({ isActive }) => (isActive ? "active-link" : "")} to={tab.path}>{tab.label}</NavLink>))}
            </nav> */}
            {/* <AppBar>
                <Container maxWidth='xl'>
                    <Toolbar disableGutters>
                        <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, backgroundColor:  "black" }}>
                            <Button variant="outlined" bol>Outlined</Button>
                            {tabs.map((tab, key) => (
                                <Button>
                                    <NavLink key={key} to={tab.path}>{tab.label}</NavLink>
                                </Button>
                            ))}
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar> */}
            ;

<AppBar position="static" color="default" elevation={2}>
  <Container maxWidth="xl">
    <Toolbar disableGutters sx={{ minHeight: 80 }}>
      
      {/* LEWA STRONA – logo + nazwy */}
      <Box sx={{ display: "flex", alignItems: "center", mr: 4 }}>
        <Box
          component="a"
          href="https://oze.zut.edu.pl/"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ display: "flex", alignItems: "center", mr: 2 }}
        >
          <Box
            component="img"
            src={`${import.meta.env.BASE_URL}kioze-logo.png`}
            alt="Katedra Inżynierii Odnawialnych Źródeł Energii"
            sx={{ height: 56 }}
          />
        </Box>

        <Stack spacing={0.3}>
          <Typography variant="subtitle1" fontWeight={600}>
            IoT Platforma Edu-Badawcza
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Katedra Inżynierii Odnawialnych Źródeł Energii
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Technikum Łączności i Multimediów Cyfrowych w Szczecinie
          </Typography>
        </Stack>
      </Box>

      {/* PRAWA STRONA – nawigacja */}
      <Box sx={{ flexGrow: 1, display: "flex", justifyContent: "flex-end", gap: 1 }}>
        {tabs.map((tab, key) => (
          <Button
            key={key}
            component={NavLink}
            to={tab.path}
            aria-label={tab.label}
            sx={{
              px: 3,
              py: 1.2,
              fontWeight: 500,
              textTransform: "none",
              borderRadius: 2,
              color: "text.primary",

              "&.active": {
                backgroundColor: "primary.main",
                color: "primary.contrastText",
              },

              "&:hover": {
                backgroundColor: "primary.light",
              },

              "&:focus-visible": {
                outline: "3px solid",
                outlineColor: "primary.main",
                outlineOffset: "2px",
              },
            }}
          >
            {tab.label}
          </Button>
        ))}
      </Box>
    </Toolbar>
  </Container>
</AppBar>
            {/* <div className="header-right">
                <div className="pge-funding">
                    <h2 className="funding-text">Projekt dofinansowany przez Fundację PGE</h2>
                    <a href="https://fundacjapge.pl/" target="_blank" className="logo-link" rel="noopener noreferrer">
                        <img src={`${import.meta.env.BASE_URL}pge-fundacja.png`} alt="PGE Fundacja" className="header-logo" />
                    </a>
                </div>
                <div className="toggle">
                    <DarkModeToggle />
                </div>
            </div> */}
        </div>
    )
}

export default Header