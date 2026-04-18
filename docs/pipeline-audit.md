# Pipeline Audit & Physical Device Readiness

Not Ready for Physical Devices

---

## What's Working Well

| Area | Status |
|---|---|
| CDM null-deletion transformer | All 10 flows |
| Tag/field separation | Correct across all flows |
| Unified `renewable_energy` bucket | Confirmed |
| Canonical measurement names | 9/10 flows correct |
| Grafana dashboards | Remapped to CDM fields |
| API dual-filter queries | `_measurement` + `station_id` |

---

## Critical Blockers for Physical Devices

### 1. MQTT Topic Mismatch — the biggest problem

The CDM spec (`IoT_Data_Arch-JSON-MQTT.md`) defines topics as:
```
wksir/kioze/<category>/<station>/telemetry
```
But every Node-RED flow subscribes to:
```
devices/photovoltaic/+/telemetry
devices/wind_turbine/+/telemetry
... etc.
```
A physical device publishing to `wksir/kioze/pv/rotate/telemetry` **hits no subscriber**. Data is silently dropped.

### 2. Loopback-Only Architecture

Each flow is self-contained: it simulates → publishes to MQTT → immediately subscribes to itself. There is no dedicated ingestion flow that only listens for external publishers. The wildcard subscriptions (`devices/<category>/+/telemetry`) would catch an external device IF it uses the `devices/` prefix — but that contradicts the spec.

### 4. No Input Validation / Schema Enforcement

The transformer trusts whatever JSON arrives. A physical device sending malformed data, wrong units, or extra fields goes straight to InfluxDB with no rejection or alerting.

### 5. MQTT Security — Open Broker

```
allow_anonymous true   # mosquitto.conf
Port 40098 → exposed to host/internet  # docker-compose.yml
```
Any device (or attacker) can publish to any topic. No ACLs, no TLS, no authentication.

---

## Minor Issues

| Issue | Location |
|---|---|
| `energy-storage` (hyphen) measurement name | `node-red/flows/v2.0-energy-storage-simulation.json` + `api/src/index.js:148` |
| `station_id: "turbine_is"` for energy storage — semantically wrong name | energy-storage flow |
| `algae_telemetry` endpoint requires an extra `device_id` param unlike all others | `api/src/index.js` |
