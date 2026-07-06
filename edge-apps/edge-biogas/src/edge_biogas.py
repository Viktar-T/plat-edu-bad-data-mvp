#!/usr/bin/env python3
"""Biogas Raspberry Pi MQTT edge publisher."""

from __future__ import annotations

import argparse
import json
import logging
import random
import signal
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from threading import Event
from typing import Any, Dict

import paho.mqtt.client as mqtt


INITIAL_VALUES = {
    "temperature_top_c": 37.5,
    "temperature_bottom_c": 36.8,
    "ph_value": 7.2,
    "methane_ch4_percent": 62.5,
    "carbon_dioxide_co2_percent": 35.0,
    "hydrogen_sulfide_h2s_ppm": 120.0,
    "volatile_fatty_acids_vfa_mg_l": None,
    "alkalinity_alk_mg_l": None,
    "total_ammonia_tan_mg_l": None,
    "gas_pressure_kpa": 12.5,
    "gas_flow_rate_l_min": 2.4,
    "storage_volume_m3": 1.2,
    "water_level_cm": 85.0,
    "agitator_speed_rpm": 15.0,
}

LIMITS = {
    "temperature_top_c": (20.0, 60.0),
    "temperature_bottom_c": (20.0, 60.0),
    "ph_value": (6.0, 8.5),
    "methane_ch4_percent": (40.0, 85.0),
    "carbon_dioxide_co2_percent": (10.0, 60.0),
    "hydrogen_sulfide_h2s_ppm": (0.0, 1000.0),
    "gas_pressure_kpa": (0.0, 50.0),
    "gas_flow_rate_l_min": (0.0, 100.0),
    "storage_volume_m3": (0.0, 20.0),
    "water_level_cm": (0.0, 150.0),
    "agitator_speed_rpm": (0.0, 60.0),
}


class BiogasReader:
    def __init__(self, mode: str) -> None:
        self.mode = mode
        self.state = dict(INITIAL_VALUES)

    def read(self) -> Dict[str, Any]:
        if self.mode == "simulation":
            return self._read_simulation()

        raise NotImplementedError(
            f"Reader mode '{self.mode}' is not implemented. "
            "Add the real sensor/Modbus reader in BiogasReader.read()."
        )

    def _read_simulation(self) -> Dict[str, Any]:
        next_state: Dict[str, Any] = {}

        for key, previous in self.state.items():
            if previous is None:
                next_state[key] = None
                continue

            drift = abs(previous) * 0.02
            value = previous + random.uniform(-drift, drift)
            lower, upper = LIMITS.get(key, (-1000000.0, 1000000.0))
            next_state[key] = round(max(lower, min(upper, value)), 2)

        self.state = next_state
        return next_state


def load_config(path: Path) -> Dict[str, Any]:
    with path.open("r", encoding="utf-8") as handle:
        return json.load(handle)


def epoch_ms() -> int:
    return int(time.time() * 1000)


def iso_timestamp() -> str:
    return datetime.now(timezone.utc).isoformat()


def compact_without_nulls(values: Dict[str, Any]) -> Dict[str, Any]:
    return {key: value for key, value in values.items() if value is not None}


def build_payload(config: Dict[str, Any], data: Dict[str, Any]) -> Dict[str, Any]:
    device = config["device"]
    return {
        "device_id": device["device_id"],
        "device_type": device["device_type"],
        "device_model": device["device_model"],
        "connection_type": device["connection_type"],
        "timestamp": epoch_ms(),
        "data": compact_without_nulls(data),
        "status": "operational",
        "location": device["location"],
        "fault_type": None,
    }


def make_client(config: Dict[str, Any], connected: Event) -> mqtt.Client:
    mqtt_config = config["mqtt"]
    client = mqtt.Client(client_id=mqtt_config["client_id"], clean_session=True)

    username = mqtt_config.get("username")
    password = mqtt_config.get("password")
    if username:
        client.username_pw_set(username, password)

    status_topic = mqtt_config.get("status_topic")
    if status_topic:
        offline_payload = json.dumps({"status": "offline", "timestamp": iso_timestamp()})
        client.will_set(status_topic, offline_payload, qos=1, retain=True)

    def on_connect(client: mqtt.Client, _userdata: Any, _flags: Dict[str, Any], rc: int) -> None:
        if rc == 0:
            connected.set()
            logging.info("Connected to MQTT broker")
            if status_topic:
                online_payload = json.dumps({"status": "online", "timestamp": iso_timestamp()})
                client.publish(status_topic, online_payload, qos=1, retain=True)
        else:
            logging.error("MQTT connection failed with code %s", rc)

    def on_disconnect(_client: mqtt.Client, _userdata: Any, rc: int) -> None:
        connected.clear()
        if rc != 0:
            logging.warning("Unexpected MQTT disconnect; paho will retry")

    client.on_connect = on_connect
    client.on_disconnect = on_disconnect
    client.reconnect_delay_set(min_delay=1, max_delay=60)
    return client


def run(config: Dict[str, Any]) -> int:
    mqtt_config = config["mqtt"]
    reader_config = config["reader"]
    stop_requested = Event()
    connected = Event()

    def request_stop(_signum: int, _frame: Any) -> None:
        stop_requested.set()

    signal.signal(signal.SIGINT, request_stop)
    signal.signal(signal.SIGTERM, request_stop)

    reader = BiogasReader(reader_config["mode"])
    client = make_client(config, connected)

    client.connect(
        mqtt_config["host"],
        int(mqtt_config["port"]),
        int(mqtt_config.get("keepalive_seconds", 60)),
    )
    client.loop_start()

    if not connected.wait(timeout=15):
        logging.error("Timed out waiting for MQTT connection")
        client.loop_stop()
        return 1

    topic = mqtt_config["telemetry_topic"]
    qos = int(mqtt_config.get("qos", 1))
    retain = bool(mqtt_config.get("retain_telemetry", False))
    interval = float(reader_config.get("publish_interval_seconds", 5))

    logging.info("Publishing biogas telemetry to %s every %s seconds", topic, interval)

    try:
        while not stop_requested.is_set():
            payload = build_payload(config, reader.read())
            result = client.publish(topic, json.dumps(payload), qos=qos, retain=retain)
            result.wait_for_publish(timeout=10)

            if result.rc == mqtt.MQTT_ERR_SUCCESS:
                logging.info("Published telemetry timestamp=%s", payload["timestamp"])
            else:
                logging.warning("Publish returned MQTT code %s", result.rc)

            stop_requested.wait(interval)
    finally:
        status_topic = mqtt_config.get("status_topic")
        if status_topic and connected.is_set():
            offline_payload = json.dumps({"status": "offline", "timestamp": iso_timestamp()})
            client.publish(status_topic, offline_payload, qos=1, retain=True).wait_for_publish(timeout=5)
        client.loop_stop()
        client.disconnect()

    return 0


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Biogas MQTT edge publisher")
    parser.add_argument(
        "--config",
        default="config.example.json",
        help="Path to JSON config file",
    )
    parser.add_argument(
        "--log-level",
        default="INFO",
        choices=["DEBUG", "INFO", "WARNING", "ERROR"],
        help="Logging level",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    logging.basicConfig(
        level=getattr(logging, args.log_level),
        format="%(asctime)s %(levelname)s %(message)s",
    )

    config_path = Path(args.config)
    try:
        return run(load_config(config_path))
    except Exception:
        logging.exception("edge-biogas failed")
        return 1


if __name__ == "__main__":
    sys.exit(main())
