# Deploying SaysuSec Toolkit on a VPS

## Prerequisites

- A VPS (Ubuntu 22.04+ recommended) with at least 1GB RAM
- A domain name pointed to your VPS IP (e.g., `saysusec.com`)
- SSH access to the VPS

---

## 1. Initial Server Setup

```bash
# Connect to your VPS
ssh root@your-server-ip

# Update system
apt update && apt upgrade -y

# Create a non-root user
adduser deploy
usermod -aG sudo deploy

# Switch to the new user
su - deploy
```

## 2. Install Docker & Docker Compose

```bash
# Install Docker
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER

# Log out and back in for group changes
exit
su - deploy

# Verify
docker --version
docker compose version
```

## 3. Install Nginx (Host Reverse Proxy)

```bash
sudo apt install -y nginx certbot python3-certbot-nginx
```

## 4. Clone & Configure the App

```bash
# Clone your repository
git clone https://your-repo-url.git /home/deploy/saysusec
cd /home/deploy/saysusec

# Create environment file
cp .env.example .env
```

Edit `.env` with secure values:

```bash
nano .env
```

```env
INTERNAL_API_KEY=your-random-64-char-string-here
DB_ROOT_PASSWORD=strong-root-password-here
DB_PASSWORD=strong-db-password-here
DEBUG=false
```

Generate a secure API key:

```bash
openssl rand -hex 32
```

## 5. Update Docker Compose for Production

Change the nginx port binding to only listen on localhost (the host nginx will proxy to it):

```yaml
# In docker-compose.yml, change:
ports:
  - "8080:80"
# To:
ports:
  - "127.0.0.1:8080:80"
```

## 6. Build & Start the App

```bash
cd /home/deploy/saysusec
docker compose up --build -d
```

Verify all containers are running:

```bash
docker compose ps
docker compose logs -f
```

## 7. Configure Host Nginx as Reverse Proxy

```bash
sudo nano /etc/nginx/sites-available/saysusec
```

Paste:

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;

        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
}
```

Enable the site:

```bash
sudo ln -s /etc/nginx/sites-available/saysusec /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

## 8. SSL Certificate (Let's Encrypt)

```bash
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

Follow the prompts. Certbot will auto-configure HTTPS and set up auto-renewal.

Verify auto-renewal:

```bash
sudo certbot renew --dry-run
```

## 9. Firewall Setup

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
sudo ufw status
```

## 10. Auto-Start on Reboot

Docker services restart automatically if you add restart policies. Update `docker-compose.yml`:

```yaml
services:
  nginx:
    restart: unless-stopped
  nextjs:
    restart: unless-stopped
  fastapi:
    restart: unless-stopped
  mariadb:
    restart: unless-stopped
```

## 11. Monitoring & Logs

```bash
# View logs
docker compose logs -f

# View specific service
docker compose logs -f fastapi

# Check disk usage
docker system df

# Prune unused images
docker image prune -f
```

## 12. Updating the App

```bash
cd /home/deploy/saysusec
git pull origin main
docker compose up --build -d
```

---

## Security Checklist

- [ ] `.env` file has strong, unique passwords
- [ ] `INTERNAL_API_KEY` is a random 32+ character string
- [ ] Docker port `8080` bound to `127.0.0.1` only
- [ ] UFW firewall enabled (only SSH + Nginx open)
- [ ] SSL/HTTPS configured via Let's Encrypt
- [ ] `DEBUG=false` in production
- [ ] Regular OS updates: `sudo apt update && sudo apt upgrade`
- [ ] Docker images updated periodically

---

## Optional: Systemd Service (Alternative to `docker compose up -d`)

```bash
sudo nano /etc/systemd/system/saysusec.service
```

```ini
[Unit]
Description=SaysuSec Toolkit
Requires=docker.service
After=docker.service

[Service]
Type=oneshot
RemainAfterExit=yes
User=deploy
WorkingDirectory=/home/deploy/saysusec
ExecStart=/usr/bin/docker compose up -d
ExecStop=/usr/bin/docker compose down

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable saysusec
sudo systemctl start saysusec
```
