# edge-biogas

Raspberry Pi edge publisher for the biogas station.

It publishes telemetry to:

```text
wksir/kioze/biogas/biogas_1/telemetry
```

The current reader is a simulation mode that mirrors the fields expected by the central ingestion flow. Replace `BiogasReader.read()` in `src/edge_biogas.py` with the real hardware reader when the Pi is connected to sensors, PLC, or a Modbus gateway.

## Install On Raspberry Pi

```bash
cd edge-apps/edge-biogas
python3 -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
```

## Run

```bash
python src/edge_biogas.py --config config.example.json
```

For production, create a local config from `config.example.json` and set the broker host, port, username, and password for your deployment.

## Payload Shape

```json
{
  "device_id": "biogas",
  "device_type": "biogas_plant",
  "device_model": "raspberry_pi_edge_biogas_v1",
  "connection_type": "simulated_edge",
  "timestamp": 1711627220000,
  "data": {
    "temperature_top_c": 37.5,
    "temperature_bottom_c": 36.8,
    "ph_value": 7.2,
    "methane_ch4_percent": 62.5,
    "carbon_dioxide_co2_percent": 35.0,
    "hydrogen_sulfide_h2s_ppm": 120.0,
    "gas_pressure_kpa": 12.5,
    "gas_flow_rate_l_min": 2.4,
    "storage_volume_m3": 1.2,
    "water_level_cm": 85.0,
    "agitator_speed_rpm": 15.0
  },
  "status": "operational",
  "location": "site_c",
  "fault_type": null
}
```

## systemd

`systemd/edge-biogas.service` is a template for running this app at boot on the Pi. Update `WorkingDirectory`, `ExecStart`, and `User` to match the Pi path and account.
