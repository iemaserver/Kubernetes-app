# Docker Deployment Guide

## Prerequisites
- Docker installed on your system
- Docker Compose (comes with Docker Desktop)

## Quick Start with Docker Compose

1. **Create environment file:**
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` with your actual MongoDB URI and JWT secret.

2. **Build and run both services:**
   ```bash
   docker-compose up -d
   ```

3. **Access the application:**
   - Frontend: http://localhost
   - Backend API: http://localhost:5000

4. **Stop the services:**
   ```bash
   docker-compose down
   ```

## Individual Service Deployment

### Backend Deployment

1. **Build the Docker image:**
   ```bash
   cd backend
   docker build -t todo-backend .
   ```

2. **Run the container:**
   ```bash
   docker run -d \
     --name todo-backend \
     -p 5000:5000 \
     -e MONGODB_URI="your_mongodb_uri" \
     -e JWT_SECRET="your_jwt_secret" \
     -e PORT=5000 \
     todo-backend
   ```

3. **Check logs:**
   ```bash
   docker logs todo-backend
   ```

### Frontend Deployment

1. **Update API URL:**
   Edit `frontend/.env` to point to your backend URL:
   ```
   VITE_API_URL=http://your-backend-url:5000/api
   ```

2. **Build the Docker image:**
   ```bash
   cd frontend
   docker build -t todo-frontend .
   ```

3. **Run the container:**
   ```bash
   docker run -d \
     --name todo-frontend \
     -p 80:80 \
     todo-frontend
   ```

4. **Check logs:**
   ```bash
   docker logs todo-frontend
   ```

## Production Deployment Tips

### Backend
- Use environment variables for sensitive data
- Consider using a reverse proxy (nginx) for SSL/TLS
- Set up health checks
- Use Docker volumes for persistent data if needed

### Frontend
- Update VITE_API_URL to your production backend URL before building
- Configure SSL/TLS certificates in nginx
- Use a CDN for static assets
- Enable gzip compression (included in nginx.conf)

## Useful Docker Commands

```bash
# View running containers
docker ps

# View all containers
docker ps -a

# Stop a container
docker stop <container-name>

# Remove a container
docker rm <container-name>

# Remove an image
docker rmi <image-name>

# View logs
docker logs -f <container-name>

# Execute command in running container
docker exec -it <container-name> sh

# Rebuild and restart services
docker-compose up -d --build

# View docker-compose logs
docker-compose logs -f
```

## Environment Variables

### Backend (.env)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `PORT` - Server port (default: 5000)

### Frontend (.env)
- `VITE_API_URL` - Backend API URL (e.g., http://localhost:5000/api)

## Troubleshooting

### Backend won't connect to MongoDB
- Ensure MONGODB_URI is correct
- Check if MongoDB Atlas allows connections from your Docker container's IP
- For MongoDB Atlas, add 0.0.0.0/0 to IP whitelist (or specific Docker host IP)

### Frontend can't reach backend
- Update VITE_API_URL in frontend/.env before building
- Ensure CORS is configured correctly in backend
- Check if backend container is running: `docker ps`

### Port already in use
- Change the port mapping: `-p 8080:80` instead of `-p 80:80`
- Or stop the service using that port

## Security Notes

- Never commit .env files with real credentials
- Use Docker secrets in production
- Regularly update base images
- Scan images for vulnerabilities: `docker scan <image-name>`
- Use non-root users in containers (consider adding USER directive)
