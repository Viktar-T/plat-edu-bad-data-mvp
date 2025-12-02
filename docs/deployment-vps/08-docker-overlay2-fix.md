# 🔧 Docker Overlay2 Storage Driver Fix

## Problem Description

**Error Message:**
```
ERROR: readlink /var/lib/docker/overlay2/l/SMWL6GNMTLLAZBHDUSB5HP6WPO: no such file or directory
ERROR: readlink /var/lib/docker/overlay2/l/VF7TEN36SXTXIC2KX6U5L7AEKM: no such file or directory
```

**What This Means:**
Docker's overlay2 storage driver has corrupted or missing symlinks. This typically occurs after:
- Docker daemon crashes
- System crashes or improper shutdowns
- Disk space issues
- Filesystem corruption
- Manual cleanup of Docker data

**Impact:**
- Cannot start containers with `docker-compose up -d`
- Cannot check container status with `docker-compose ps`
- Docker commands fail with overlay2 errors

---

## Solution 1: Quick Fix (Recommended)

This method cleans up corrupted symlinks and restarts Docker:

```bash
# Navigate to project directory
cd ~/plat-edu-bad-data-mvp

# Stop all containers (if any are running)
sudo docker-compose down 2>/dev/null || true

# Stop Docker daemon
sudo systemctl stop docker

# Clean up corrupted overlay2 symlinks
sudo find /var/lib/docker/overlay2/l -type l -xtype l -delete 2>/dev/null || true

# Restart Docker daemon
sudo systemctl start docker

# Wait a few seconds for Docker to initialize
sleep 5

# Verify Docker is running
sudo systemctl status docker

# Try starting containers again
sudo docker-compose up -d

# Check status
sudo docker-compose ps
```

---

## Solution 2: Complete Cleanup (If Solution 1 Doesn't Work)

**⚠️ WARNING**: This will remove all stopped containers, unused images, and build cache. Your data volumes are safe, but you'll need to rebuild images.

```bash
# Navigate to project directory
cd ~/plat-edu-bad-data-mvp

# Stop all containers
sudo docker-compose down

# Stop Docker daemon
sudo systemctl stop docker

# Remove corrupted overlay2 symlinks
sudo find /var/lib/docker/overlay2/l -type l -xtype l -delete 2>/dev/null || true

# Clean up Docker system (removes unused resources)
sudo docker system prune -a -f

# Restart Docker daemon
sudo systemctl start docker

# Wait for Docker to initialize
sleep 5

# Rebuild and start containers
sudo docker-compose up -d --build

# Check status
sudo docker-compose ps
```

---

## Solution 3: Nuclear Option (Last Resort)

**⚠️ WARNING**: This will remove ALL Docker containers, images, volumes, and networks. You will lose all data unless it's stored in bind mounts (which your project uses).

**Only use this if:**
- Solutions 1 and 2 don't work
- You have backups of all important data
- You're okay with rebuilding everything from scratch

```bash
# Navigate to project directory
cd ~/plat-edu-bad-data-mvp

# Stop all containers
sudo docker-compose down -v

# Stop Docker daemon
sudo systemctl stop docker

# Remove all Docker data (⚠️ DESTRUCTIVE)
sudo rm -rf /var/lib/docker/overlay2

# Restart Docker daemon (will recreate overlay2)
sudo systemctl start docker

# Wait for Docker to initialize
sleep 10

# Verify Docker is working
sudo docker run hello-world

# Rebuild everything from scratch
sudo docker-compose up -d --build

# Check status
sudo docker-compose ps
```

**After this, you'll need to:**
1. Reconfigure InfluxDB authentication in Node-RED UI
2. Reconfigure Grafana data sources
3. Restore any data from backups (if needed)

---

## Solution 4: Automated Fix Script

Use the provided script to automatically fix the issue:

```bash
# Navigate to project directory
cd ~/plat-edu-bad-data-mvp

# Make script executable
chmod +x scripts/fix-docker-overlay2.sh

# Run the fix script
sudo ./scripts/fix-docker-overlay2.sh

# After script completes, start containers
sudo docker-compose up -d
```

---

## Prevention

To prevent this issue in the future:

1. **Proper Shutdown**: Always shut down containers gracefully:
   ```bash
   sudo docker-compose down
   ```

2. **Monitor Disk Space**: Check disk space regularly:
   ```bash
   df -h
   sudo docker system df
   ```

3. **Regular Cleanup**: Clean up unused Docker resources:
   ```bash
   sudo docker system prune -f
   ```

4. **Backup Important Data**: Regularly backup bind mount directories:
   ```bash
   # Backup InfluxDB data
   tar -czf influxdb-backup-$(date +%Y%m%d).tar.gz ./influxdb/data
   
   # Backup Grafana data
   tar -czf grafana-backup-$(date +%Y%m%d).tar.gz ./grafana/data
   
   # Backup Node-RED data
   tar -czf nodered-backup-$(date +%Y%m%d).tar.gz ./node-red/data
   ```

5. **Monitor Docker Logs**: Check Docker daemon logs for issues:
   ```bash
   sudo journalctl -u docker.service -f
   ```

---

## Verification After Fix

After applying a fix, verify everything is working:

```bash
# Check Docker daemon status
sudo systemctl status docker

# Check container status
sudo docker-compose ps

# Check container logs
sudo docker-compose logs --tail=50

# Test service health
curl -I http://localhost:8086/health  # InfluxDB
curl -I http://localhost:3000/api/health  # Grafana
curl -I http://localhost:1880  # Node-RED
```

---

## Additional Troubleshooting

If the issue persists:

1. **Check Disk Space:**
   ```bash
   df -h
   sudo docker system df
   ```

2. **Check Docker Logs:**
   ```bash
   sudo journalctl -u docker.service --no-pager | tail -100
   ```

3. **Check Filesystem:**
   ```bash
   sudo fsck -n /dev/sda1  # Replace with your actual device
   ```

4. **Check Docker Storage Driver:**
   ```bash
   sudo docker info | grep "Storage Driver"
   ```

5. **Verify Overlay2 Directory:**
   ```bash
   ls -la /var/lib/docker/overlay2/l/ | head -20
   ```

---

## Related Documentation

- [Docker System Maintenance](../deployment-vps/06-maintanence-vps.md)
- [Server Restart Guide](../deployment-vps/07-server-restart-guide.md)
- [Troubleshooting Guide](../deployment-vps/05-validation-testing-and-troubleshooting.md)

---

## Quick Reference Commands

```bash
# Quick fix (most common)
sudo systemctl stop docker
sudo find /var/lib/docker/overlay2/l -type l -xtype l -delete
sudo systemctl start docker
sudo docker-compose up -d

# Check status
sudo docker-compose ps
sudo docker system df
df -h
```

