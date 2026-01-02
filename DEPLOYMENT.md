# 🚀 Deployment Guide

Step-by-step guide to deploy the Construction Business website to production.

---

## 📋 Prerequisites

- Node.js environment (v14+)
- MongoDB Atlas account (or MongoDB server)
- Domain name (optional)
- Web hosting service account

---

## 🎯 Deployment Options

1. **Full-Stack Hosting (Recommended for Beginners)**
   - Heroku
   - Render
   - Railway

2. **Separate Hosting**
   - Frontend: Vercel, Netlify
   - Backend: Heroku, Render, Railway
   - Database: MongoDB Atlas

3. **VPS/Cloud**
   - AWS EC2
   - Digital Ocean
   - Google Cloud Platform

---

## 📦 Method 1: Deploy to Render (Recommended)

### Backend Deployment

1. **Prepare Backend**
   ```bash
   cd backend
   # Ensure package.json has correct start script
   # "start": "node server.js"
   ```

2. **Create Render Account**
   - Go to [render.com](https://render.com)
   - Sign up / Log in with GitHub

3. **Create New Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name:** construction-backend
     - **Environment:** Node
     - **Build Command:** `cd backend && npm install`
     - **Start Command:** `cd backend && npm start`
     - **Plan:** Free

4. **Add Environment Variables**
   ```
   PORT=5000
   NODE_ENV=production
   MONGODB_URI=<your-mongodb-atlas-uri>
   SESSION_SECRET=<strong-random-string>
   FRONTEND_URL=<your-frontend-url>
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Note the backend URL (e.g., https://construction-backend.onrender.com)

### Frontend Deployment

1. **Update API URL**
   - Create `.env.production` in frontend folder:
   ```
   REACT_APP_API_URL=https://construction-backend.onrender.com/api
   ```

2. **Build Frontend**
   ```bash
   cd frontend
   npm run build
   ```

3. **Deploy to Render**
   - Create another Web Service for frontend
   - Configure:
     - **Environment:** Static Site
     - **Build Command:** `cd frontend && npm install && npm run build`
     - **Publish Directory:** `frontend/build`

4. **Update Backend CORS**
   - Update FRONTEND_URL in backend environment variables
   - Redeploy backend

---

## 📦 Method 2: Deploy to Heroku

### Backend Deployment

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   cd backend
   heroku create construction-backend
   ```

4. **Add MongoDB Atlas**
   - Set up MongoDB Atlas cluster
   - Get connection string

5. **Set Environment Variables**
   ```bash
   heroku config:set MONGODB_URI=<your-mongodb-uri>
   heroku config:set SESSION_SECRET=<random-string>
   heroku config:set FRONTEND_URL=<frontend-url>
   heroku config:set NODE_ENV=production
   ```

6. **Deploy**
   ```bash
   git add .
   git commit -m "Deploy to Heroku"
   git push heroku main
   ```

### Frontend Deployment

1. **Deploy to Vercel**
   ```bash
   cd frontend
   npm install -g vercel
   vercel
   ```

2. **Configure Environment**
   - Add `REACT_APP_API_URL` in Vercel dashboard
   - Set to your Heroku backend URL

---

## 🗄️ MongoDB Atlas Setup

1. **Create Account**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for free tier

2. **Create Cluster**
   - Choose cloud provider (AWS recommended)
   - Select region closest to your users
   - Create cluster (takes 3-5 minutes)

3. **Configure Access**
   - Database Access: Create database user
   - Network Access: Allow access from anywhere (0.0.0.0/0)

4. **Get Connection String**
   - Click "Connect" → "Connect your application"
   - Copy connection string
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with `construction_business`

5. **Seed Database**
   ```bash
   # Update .env with MongoDB Atlas URI
   cd backend
   npm run seed
   ```

---

## 🔧 Production Optimizations

### Backend

1. **Enable Compression**
   ```bash
   npm install compression
   ```
   
   In `app.js`:
   ```javascript
   const compression = require('compression');
   app.use(compression());
   ```

2. **Set Security Headers**
   ```bash
   npm install helmet
   ```
   
   In `app.js`:
   ```javascript
   const helmet = require('helmet');
   app.use(helmet());
   ```

3. **Rate Limiting**
   ```bash
   npm install express-rate-limit
   ```

### Frontend

1. **Optimize Build**
   - Already configured in `package.json`
   - Run `npm run build` for production

2. **Add Service Worker (Optional)**
   - For offline capabilities
   - PWA features

---

## 🔐 Security Checklist

- [ ] Change default admin password
- [ ] Use strong SESSION_SECRET
- [ ] Enable HTTPS (usually automatic on hosting platforms)
- [ ] Set secure cookie options in production
- [ ] Configure CORS to specific domains
- [ ] Add rate limiting
- [ ] Implement input validation everywhere
- [ ] Keep dependencies updated
- [ ] Use environment variables for secrets
- [ ] Enable MongoDB authentication

---

## 📊 Monitoring & Maintenance

1. **Logging**
   - Check application logs regularly
   - Use Heroku logs: `heroku logs --tail`

2. **Uptime Monitoring**
   - Use UptimeRobot or similar service
   - Monitor both frontend and backend

3. **Performance**
   - Use Lighthouse for frontend analysis
   - Monitor API response times

4. **Backups**
   - MongoDB Atlas provides automatic backups
   - Export important data regularly

---

## 🌍 Custom Domain Setup

### For Render:
1. Go to Settings → Custom Domain
2. Add your domain
3. Update DNS records as instructed

### For Heroku:
1. `heroku domains:add www.yourdomain.com`
2. Update DNS records

### DNS Configuration:
```
Type: CNAME
Name: www
Value: <your-app-url>
```

---

## 🔄 Continuous Deployment

### GitHub Actions (Example)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: cd backend && npm install
      - run: cd frontend && npm install && npm run build
      # Add deployment steps
```

---

## ❓ Troubleshooting

### Issue: CORS Error
**Solution:** Ensure FRONTEND_URL environment variable is set correctly in backend

### Issue: Database Connection Failed
**Solution:** Check MongoDB Atlas IP whitelist and connection string

### Issue: Build Failed
**Solution:** Check Node version compatibility, clear node_modules and reinstall

### Issue: 404 on Refresh (React Router)
**Solution:** Add `_redirects` file in build folder:
```
/*  /index.html  200
```

---

## 📝 Post-Deployment

1. **Test All Features**
   - [ ] Homepage loads
   - [ ] All pages accessible
   - [ ] Contact form works
   - [ ] Admin login works
   - [ ] CRUD operations work

2. **Performance Testing**
   - [ ] Run Lighthouse audit
   - [ ] Check page load times
   - [ ] Test on mobile devices

3. **SEO Setup**
   - [ ] Submit sitemap to Google
   - [ ] Set up Google Analytics (optional)
   - [ ] Add meta tags (already included)

---

## 🎉 Success!

Your application is now live and ready for users!

**Next Steps:**
- Share with your client
- Add to your portfolio
- Monitor usage and feedback
- Plan future enhancements

---

For more help, consult:
- [Render Documentation](https://render.com/docs)
- [Heroku Documentation](https://devcenter.heroku.com)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com)
