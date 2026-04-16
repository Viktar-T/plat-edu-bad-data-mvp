#!/bin/bash

# =============================================================================
# Local Development Script
# Renewable Energy IoT Monitoring System
# =============================================================================
# This script sets up and starts the local development environment
# Uses standard ports for easy development and testing
# =============================================================================

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Flags
STOP=false
RESTART=false
LOGS=false
STATUS=false
NO_REBUILD=false

# Parse arguments
for arg in "$@"; do
    case $arg in
        --stop)    STOP=true ;;
        --restart) RESTART=true ;;
        --logs)    LOGS=true ;;
        --status)  STATUS=true ;;
        --no-rebuild) NO_REBUILD=true ;;
    esac
done

write_color_output() {
    local message="$1"
    local color="${2:-NC}"
    case $color in
        Green)  echo -e "${GREEN}${message}${NC}" ;;
        Yellow) echo -e "${YELLOW}${message}${NC}" ;;
        Cyan)   echo -e "${CYAN}${message}${NC}" ;;
        Red)    echo -e "${RED}${message}${NC}" ;;
        *)      echo -e "${message}" ;;
    esac
}

test_docker() {
    docker version > /dev/null 2>&1
    return $?
}

get_docker_compose_cmd() {
    if docker compose version > /dev/null 2>&1; then
        echo "docker compose"
    elif docker-compose version > /dev/null 2>&1; then
        echo "docker-compose"
    else
        write_color_output "⚠️  Warning: Could not detect docker compose version, using 'docker compose' as default" "Yellow"
        echo "docker compose"
    fi
}

DOCKER_COMPOSE_CMD=$(get_docker_compose_cmd)

test_required_files() {
    local required_files=("docker-compose.local.yml" ".env.local")
    local missing_files=()

    for file in "${required_files[@]}"; do
        if [ ! -f "$file" ]; then
            missing_files+=("$file")
        fi
    done

    echo "${missing_files[@]}"
}

setup_environment() {
    write_color_output "Setting up local development environment..." "Green"

    if [ ! -f ".env.local" ]; then
        if [ -f "env.example" ]; then
            write_color_output "Creating .env.local from env.example..." "Yellow"
            cp "env.example" ".env.local"
            write_color_output "Created .env.local" "Green"
        else
            write_color_output "env.example not found!" "Red"
            exit 1
        fi
    fi

    write_color_output "Configuring environment variables (.env)..." "Yellow"
    cp ".env.local" ".env"
    write_color_output "Environment configured" "Green"
}

start_services() {
    local should_rebuild="${1:-true}"
    local use_no_cache="${2:-false}"

    write_color_output "Starting local development services..." "Green"

    write_color_output "Stopping any existing containers..." "Yellow"
    $DOCKER_COMPOSE_CMD -f docker-compose.local.yml down 2>/dev/null

    if [ "$should_rebuild" = true ]; then
        if [ "$use_no_cache" = true ]; then
            write_color_output "Rebuilding services with --no-cache (fresh build)..." "Yellow"
            $DOCKER_COMPOSE_CMD -f docker-compose.local.yml build --no-cache
            if [ $? -ne 0 ]; then
                write_color_output "Failed to build services" "Red"
                exit 1
            fi
            write_color_output "Starting services..." "Yellow"
            $DOCKER_COMPOSE_CMD -f docker-compose.local.yml up -d
        else
            write_color_output "Rebuilding and starting services with docker-compose.local.yml..." "Yellow"
            $DOCKER_COMPOSE_CMD -f docker-compose.local.yml up -d --build
        fi
    else
        write_color_output "Starting services with docker-compose.local.yml (no rebuild)..." "Yellow"
        $DOCKER_COMPOSE_CMD -f docker-compose.local.yml up -d
    fi

    if [ $? -eq 0 ]; then
        write_color_output "Services started successfully" "Green"
    else
        write_color_output "Failed to start services" "Red"
        exit 1
    fi
}

stop_services() {
    write_color_output "Stopping local development services..." "Green"
    $DOCKER_COMPOSE_CMD -f docker-compose.local.yml down
    write_color_output "Services stopped" "Green"
}

show_status() {
    write_color_output "Checking service status..." "Green"
    $DOCKER_COMPOSE_CMD -f docker-compose.local.yml ps
}

show_logs() {
    write_color_output "Showing service logs (Ctrl+C to stop)..." "Green"
    $DOCKER_COMPOSE_CMD -f docker-compose.local.yml logs -f
}

show_access_info() {
    write_color_output "" "Cyan"
    write_color_output "Local Development Access URLs (via Nginx Reverse Proxy):" "Cyan"
    write_color_output "================================================" "Cyan"
    write_color_output "  Nginx Entry Point:     http://localhost:8080" "Yellow"
    write_color_output "" "Cyan"
    write_color_output "  Path-Based Routing:" "Cyan"
    write_color_output "  - Grafana Dashboard:   http://localhost:8080/grafana/" "Yellow"
    write_color_output "  - Node-RED Editor:     http://localhost:8080/nodered/" "Yellow"
    write_color_output "  - InfluxDB Admin:      http://localhost:8080/influxdb/" "Yellow"
    write_color_output "  - Express Backend API: http://localhost:8080/api/" "Yellow"
    write_color_output "  - React Frontend:      http://localhost:8080/app/" "Yellow"
    write_color_output "  - Health Check:        http://localhost:8080/health" "Yellow"
    write_color_output "" "Cyan"
    write_color_output "  Direct Access (MQTT only):" "Cyan"
    write_color_output "  - MQTT Broker:         localhost:1883" "Yellow"
    write_color_output "  - MQTT WebSocket:      localhost:9001" "Yellow"
    write_color_output "================================================" "Cyan"

    write_color_output "" "Cyan"
    write_color_output "Default Credentials:" "Cyan"
    write_color_output "================================================" "Cyan"
    write_color_output "  Grafana:     admin / admin" "Yellow"
    write_color_output "  Node-RED:    admin / adminpassword" "Yellow"
    write_color_output "  InfluxDB:    admin / admin_password_123" "Yellow"
    write_color_output "  MQTT:        admin / admin_password_456" "Yellow"
    write_color_output "================================================" "Cyan"

    write_color_output "" "Cyan"
    write_color_output "Tips:" "Cyan"
    write_color_output "================================================" "Cyan"
    write_color_output "  - All HTTP services are accessible via nginx on port 8080" "Yellow"
    write_color_output "  - Use path-based routing: /grafana/, /nodered/, /influxdb/, /api/, /app/" "Yellow"
    write_color_output "  - MQTT remains accessible directly on ports 1883 and 9001" "Yellow"
    write_color_output "  - Use './scripts/dev-local.sh --logs' to view logs" "Yellow"
    write_color_output "  - Use './scripts/dev-local.sh --status' to check status" "Yellow"
    write_color_output "  - Use './scripts/dev-local.sh --stop' to stop services" "Yellow"
    write_color_output "  - Use './scripts/dev-local.sh --restart' to restart & rebuild services" "Yellow"
    write_color_output "  - Use './scripts/dev-local.sh --restart --no-rebuild' to restart without rebuild" "Yellow"
    write_color_output "  - Use './scripts/dev-local.sh --no-rebuild' to start without rebuild" "Yellow"
    write_color_output "================================================" "Cyan"
}

# Main script logic
write_color_output "Renewable Energy IoT - Local Development Setup" "Green"
write_color_output "================================================" "Green"
write_color_output "Using: $DOCKER_COMPOSE_CMD" "Cyan"
write_color_output ""

if ! test_docker; then
    write_color_output "Docker is not running. Please start Docker first." "Red"
    exit 1
fi

missing_files=($(test_required_files))
if [ ${#missing_files[@]} -gt 0 ]; then
    write_color_output "Missing required files:" "Red"
    for file in "${missing_files[@]}"; do
        write_color_output "  - $file" "Red"
    done
    exit 1
fi

if [ "$STOP" = true ]; then
    stop_services
    exit 0
fi

if [ "$STATUS" = true ]; then
    show_status
    exit 0
fi

if [ "$LOGS" = true ]; then
    show_logs
    exit 0
fi

if [ "$RESTART" = true ]; then
    write_color_output "Restarting and rebuilding services with --no-cache..." "Green"
    stop_services
    sleep 2
    should_rebuild=true
    [ "$NO_REBUILD" = true ] && should_rebuild=false
    start_services "$should_rebuild" true
    show_access_info
    exit 0
fi

# Default action: start services
setup_environment
should_rebuild=true
[ "$NO_REBUILD" = true ] && should_rebuild=false
start_services "$should_rebuild"

write_color_output "Waiting for services to initialize..." "Yellow"
sleep 10

show_status
show_access_info

write_color_output "Local development environment is ready." "Green"