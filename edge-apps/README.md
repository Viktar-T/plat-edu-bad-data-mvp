# Edge Apps

This folder contains Raspberry Pi / gateway apps that publish physical device telemetry into the central MQTT -> Node-RED -> InfluxDB pipeline.

The central Node-RED ingestion flow subscribes to:

```text
wksir/kioze/+/+/telemetry
```

## App Folders

| Folder | Station | MQTT topic |
|---|---|---|
| `edge-pv-scooter` | PV scooter charger | `wksir/kioze/pv/pv_2_scooter/telemetry` |
| `edge-pv-hybrid` | PV hybrid panels | `wksir/kioze/pv/pv_1_hybrid/telemetry` |
| `edge-wind-vawt` | Vertical wind turbine | `wksir/kioze/wind/turbine_vawt/telemetry` |
| `edge-wind-hawt` | Horizontal wind turbine | `wksir/kioze/wind/turbine_hawt/telemetry` |
| `edge-biogas` | Biogas plant | `wksir/kioze/biogas/biogas_1/telemetry` |
| `edge-heat-system` | Heat / Stirling system | `wksir/kioze/heat_system/heat_system_1/telemetry` |
| `edge-energy-storage` | Battery / converter storage | `wksir/kioze/energy_storage/storage_1/telemetry` |
| `edge-engine-bench` | Engine test bench | `wksir/kioze/engine_bench/engine_bench_1/telemetry` |
| `edge-algae-inside` | Indoor algae farm | `wksir/kioze/algae/inside_farm_r121/telemetry` |
| `edge-algae-outside` | Outdoor algae farm | `wksir/kioze/algae/outside/telemetry` |

## Pattern

Each app should:

1. Read local device data, for example from Modbus, serial, GPIO, CAN, REST, or a vendor SDK.
2. Convert raw readings into the platform JSON format.
3. Publish telemetry to the station MQTT topic.
4. Publish retained online/offline status if the station needs watchdog visibility.
5. Keep working locally when possible, and reconnect automatically after network loss.

The `edge-biogas` folder is the first runnable example.
