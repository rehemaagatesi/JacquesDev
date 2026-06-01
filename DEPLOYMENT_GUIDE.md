# BERWA SHOP - Deployment Guide

## Deployment Options

This guide covers deployment of BERWA SHOP to various platforms.

## Option 1: Heroku Deployment (Recommended for Beginners)

### Prerequisites
- Heroku account (https://www.heroku.com)
- Heroku CLI installed
- Git installed

### Backend Deployment to Heroku

1. **Create Heroku App**
   ```bash
   cd server_shop
   heroku create berwa-shop-api
   ```

2. **Set Environment Variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set JWT_SECRET=your_secure_key_here
   heroku config:set MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/berwashop
   ```

3. **Deploy**
   ```bash
   git push heroku main
   ```

4. **Check Logs**
   ```bash
   heroku logs --tail
   ```

### Frontend Deployment to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Update API URL in `.env.production`**
   ```bash
   VITE_API_URL=https://berwa-shop-api.herokuapp.com/api
   ```

3. **Deploy**
   ```bash
   cd client_shop
   vercel
   ```

## Option 2: AWS Deployment

### Backend (EC2)

1. **Launch EC2 Instance**
   - Ubuntu 20.04 LTS
   - t2.micro (free tier)
   - Configure security groups for ports 22, 5000

2. **SSH into Instance**
   ```bash
   ssh -i your-key.pem ubuntu@your-ec2-ip
   ```

3. **Install Node.js**
   ```bash
   curl -sL https://deb.nodesource.com/setup_16.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

4. **Install MongoDB or Use Atlas**
   - Recommended: Use MongoDB Atlas (cloud)

5. **Clone Repository**
   ```bash
   git clone your-repo-url
   cd Berwa_Shop/server_shop
   npm install
   ```

6. **Set Environment Variables**
   ```bash
   nano .env
   # Add your configuration
   ```

7. **Install PM2 for Process Management**
   ```bash
   sudo npm install -g pm2
   pm2 start server.js --name "berwa-api"
   pm2 startup
   pm2 save
   ```

### Frontend (S3 + CloudFront)

1. **Build Frontend**
   ```bash
   cd client_shop
   npm run build
   ```

2. **Create S3 Bucket**
   - Create bucket on AWS S3
   - Enable static website hosting

3. **Upload Build Files**
   ```bash
   aws s3 sync dist/ s3://your-bucket-name
   ```

4. **Create CloudFront Distribution**
   - Point to S3 bucket
   - Create CNAME for custom domain

## Option 3: DigitalOcean Deployment

### Backend (Droplet)

1. **Create Droplet**
   - Ubuntu 20.04
   - 1GB RAM ($5/month)
   - Add SSH key

2. **SSH and Setup**
   ```bash
   ssh root@your-droplet-ip
   apt update && apt upgrade -y
   curl -sL https://deb.nodesource.com/setup_16.x | sudo -E bash -
   apt install nodejs -y
   ```

3. **Install Nginx (Reverse Proxy)**
   ```bash
   apt install nginx -y
   ```

4. **Configure Nginx**
   ```nginx
   # /etc/nginx/sites-available/berwa-api
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

5. **Enable Site and Install SSL**
   ```bash
   ln -s /etc/nginx/sites-available/berwa-api /etc/nginx/sites-enabled/
   systemctl restart nginx
   
   # Install Let's Encrypt
   apt install certbot python3-certbot-nginx -y
   certbot --nginx -d your-domain.com
   ```

6. **Deploy Application**
   ```bash
   cd /var/www
   git clone your-repo-url
   cd Berwa_Shop/server_shop
   npm install
   pm2 start server.js --name "berwa-api"
   ```

### Frontend (Vercel or Netlify)

1. **Connect GitHub Repository**
2. **Set Environment Variables**
   - VITE_API_URL=https://your-api-domain.com/api
3. **Deploy with one click**

## Option 4: Docker Deployment

### Create Dockerfile for Backend

```dockerfile
# server_shop/Dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]
```

### Create Dockerfile for Frontend

```dockerfile
# client_shop/Dockerfile
FROM node:16-alpine as build

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  mongodb:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

  backend:
    build: ./server_shop
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongodb:27017/berwashop
      - JWT_SECRET=your-secret-key
    depends_on:
      - mongodb

  frontend:
    build: ./client_shop
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  mongo_data:
```

### Deploy with Docker

```bash
docker-compose up -d
```

## Option 5: Railway App Deployment

### Simple 1-Click Deployment

1. **Connect GitHub Repository**
   - Go to https://railway.app
   - Connect your GitHub account
   - Select repository

2. **Create Services**
   - Backend service (Node.js)
   - MongoDB service
   - Frontend service (Static site)

3. **Set Environment Variables**
   - Dashboard → Project → Variables

4. **Deploy**
   - Railway automatically builds and deploys

## Production Checklist

- [ ] Change `JWT_SECRET` to strong random value
- [ ] Set `NODE_ENV=production`
- [ ] Use MongoDB Atlas with authentication
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS properly
- [ ] Set up proper logging
- [ ] Enable database backups
- [ ] Configure rate limiting
- [ ] Set up monitoring and alerts
- [ ] Use environment variables for all secrets
- [ ] Test all features in production
- [ ] Set up domain name
- [ ] Configure email notifications (optional)

## Database Backup & Recovery

### MongoDB Atlas Automatic Backup
- Configured automatically
- Access via Atlas dashboard
- Set to daily backups

### Manual Backup

```bash
# Backup
mongodump --uri "mongodb+srv://user:pass@cluster.mongodb.net/berwashop" --out ./backup

# Restore
mongorestore --uri "mongodb+srv://user:pass@cluster.mongodb.net/berwashop" ./backup
```

## Monitoring & Logging

### Using PM2 Plus

```bash
pm2 plus
pm2 start server.js --name "berwa-api"
```

### Using Winston Logger (Optional Enhancement)

```bash
npm install winston
```

## Performance Optimization

1. **Enable Gzip Compression**
   - Express: Use compression middleware
   - Nginx: Enable gzip in config

2. **CDN for Frontend Assets**
   - Use CloudFront, Cloudflare, or BunnyCDN
   - Cache static files

3. **Database Optimization**
   - Add indexes to frequently queried fields
   - Monitor slow queries

4. **API Optimization**
   - Implement pagination for large datasets
   - Use caching (Redis)

## Troubleshooting Deployment

| Issue | Solution |
|-------|----------|
| Port already in use | Change PORT in .env or kill process |
| MongoDB connection | Check connection string and credentials |
| CORS errors | Verify CORS settings match frontend URL |
| Build failures | Check Node version, run `npm install` |
| Memory issues | Upgrade instance size or optimize code |

## Cost Estimation

| Service | Cost/Month | Best For |
|---------|-----------|----------|
| Heroku | $7+ (Hobby Dyno) | Beginners |
| DigitalOcean | $5 (Droplet) | Small apps |
| AWS | $0-50 (varies) | Scalability |
| Railway | $5+ (varies) | Simplicity |
| Vercel | $0+ (varies) | Frontend only |

## Recommended Stack for Beginners

1. **Backend**: Heroku (free tier has limitations, use paid) or Railway
2. **Database**: MongoDB Atlas (free tier with 512MB)
3. **Frontend**: Vercel or Netlify (free)

**Estimated Monthly Cost**: $5-10

## Next Steps

1. Choose deployment platform
2. Prepare production configuration
3. Set up database backup strategy
4. Configure monitoring
5. Test thoroughly before going live
6. Set up automatic deployments (CI/CD)

## Resources

- [Heroku Documentation](https://devcenter.heroku.com/)
- [AWS Documentation](https://docs.aws.amazon.com/)
- [DigitalOcean Tutorials](https://www.digitalocean.com/community)
- [Railway Documentation](https://docs.railway.app/)
- [Docker Documentation](https://docs.docker.com/)

---

Choose the deployment option that best fits your needs and budget!
