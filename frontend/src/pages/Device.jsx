import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { 
    Box, 
    Grid, 
    Typography, 
    Card, 
    CardContent, 
    IconButton, 
    Paper, 
    Divider,
    List,
    ListItem,
    ListItemText
} from '@mui/material';
import { 
    Visibility, 
    VisibilityOff, 
    Bolt, 
    Info, 
    Settings 
} from '@mui/icons-material';
import { MarkerImageMap } from '../api/MarkersData';
import { fetchDevice } from '../api/DeviceApi';

const Data = {
    // "biogas-plant-simulation": await Biogas(),
    "engine-test-bench-simulation": [
                                        ["Prędkość obrotowa silnika", "0", "RPM"],
                                        ["Moment obrotowy", "0", "Nm"],
                                        ["Temperatura oleju", "0", "℃"],
                                    ],
    "biogas-plant-simulation": [
                                        ["temp", "0", "℃"],
                                    ],
}


const DevicePage = () => {
    const { deviceID } = useParams();
    const DeviceDataAPI = fetchDevice(deviceID);
    DeviceDataAPI.Fetch();
    const [showImage, setShowImage] = useState(true);
    const [showDetails, setShowDetails] = useState(true);
    const fuxa_url = `${window.location.protocol}//${window.location.hostname}:1881/view?name=`+deviceID;
    // Logika sprawdzania urządzenia (z Twojego przykładu)
    const device = Data[deviceID];
    if (!deviceID || !device) {
        return (
            <Box sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant="h5" color="error">
                    {!deviceID ? "NO GIVEN DEVICE" : "DEVICE NOT FOUND"}
                </Typography>
            </Box>
        );
    }
    
    const info = device.map(arr => <Typography variant="body1">{arr[0]}: <strong>{arr[1] || '5.2'} {arr[2]}</strong></Typography>)
    // const info = device.map((arr, i) =>
    // { 
    //     let data = <Typography key={i} variant="body1">{arr.map((value, j) => { return j>0 ? <strong> {value} </strong> : value })}</Typography>
    //     return data;
    // })
    const BASE_URL = import.meta.env.BASE_URL || '/';
    const imagePath = MarkerImageMap[deviceID] || `${BASE_URL}labs/5.1. Algae-inside-farm-R121/5.1. Algae-inside.jpg`;

    return (
        <Box sx={{ flexGrow: 1, p: { xs: 2, md: 4 } }}>
            <Grid container spacing={2} sx={{ height: '100%', justifyContent: "center" }}>
                
                {/* LEWA STRONA: ZDJĘCIE */}
                {showImage && (
                    <Grid item xs={12} md={showDetails ? 6 : 12} sx={{ transition: 'all 0.3s ease', width: showDetails ? "45%" : "100%", height: "80svh" }}>
                        <Paper elevation={3} sx={{ position: 'relative', height: '100%', overflow: 'hidden', borderRadius: 2 }}>
                            <IconButton 
                                onClick={() => setShowImage(false)}
                                sx={{ position: 'absolute', top: 10, right: 10, bgcolor: 'rgba(255,255,255,0.7)', '&:hover': { bgcolor: 'white' } }}
                            >
                                <VisibilityOff />
                            </IconButton>
                            
                            <Box
                                component="img"
                                src={imagePath}
                                alt={`Picture of ${device.name}`}
                                sx={{
                                    width: '100%',
                                    height: '80svh',
                                    objectFit: 'cover',
                                    display: 'block'
                                }}
                            />
                        </Paper>
                    </Grid>
                )}

                {/* PRAWA STRONA: INFORMACJE */}
                {showDetails && (
                    <Grid item xs={12} md={showImage ? 6 : 12} sx={{ transition: 'all 0.3s ease', width: showImage ? "45%" : "100%", height: "80svh" }}>
                        <Card elevation={3} sx={{ height: '100%', borderRadius: 2 }}>
                            <CardContent>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                    <Typography variant="h4" component="h1" fontWeight="bold">
                                        {device.name}
                                    </Typography>
                                    <Box>
                                        {!showImage && (
                                            <IconButton onClick={() => setShowImage(true)} title="Pokaż zdjęcie">
                                                <Visibility />
                                            </IconButton>
                                        )}
                                        <IconButton onClick={() => setShowDetails(false)} title="Ukryj detale">
                                            <VisibilityOff />
                                        </IconButton>
                                    </Box>
                                </Box>

                                <Divider sx={{ mb: 3 }} />

                                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Bolt color="primary" /> Parametry Energetyczne
                                </Typography>
                                
                                <Box sx={{ mb: 4, p: 2, bgcolor: 'action.hover', borderRadius: 1 }}>
                                    {info}
                                    <Typography variant="body1">Energia dzisiaj: <strong>{device.dailyYield || '42 kWh'}</strong></Typography>
                                </Box>

                                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Info color="primary" /> Specyfikacja techniczna
                                </Typography>
                                
                                <List dense>
                                    <ListItem>
                                        <ListItemText primary="Typ urządzenia" secondary={device.type || "brak danych"} />
                                    </ListItem>
                                    <ListItem>
                                        <ListItemText primary="Status" secondary="Online / Praca" />
                                    </ListItem>
                                    <ListItem>
                                        <ListItemText primary="Lokalizacja" secondary={device.location || "brak danych"} />
                                    </ListItem>
                                </List>

                                {/* Kontener na SCADA / IoT */}
                                <Box className="scada-machine-details-iot" sx={{ mt: 2, p: 2, border: '1px dashed #ccc' }}>
                                    <Typography variant="caption" color="text.secondary">
                                        Moduł danych czasu rzeczywistego IoT...
                                    </Typography>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                )}
            </Grid>

            {/* Przycisk przywracania widoku, jeśli oba są ukryte (opcjonalnie) */}
            {(!showImage && !showDetails) && (
                <Box sx={{ textAlign: 'center', mt: 4 }}>
                    <IconButton onClick={() => {setShowImage(true); setShowDetails(true)}}>
                        <Visibility /> Przywróć widok
                    </IconButton>
                </Box>
            )}
        </Box>
    );
};

export default DevicePage;