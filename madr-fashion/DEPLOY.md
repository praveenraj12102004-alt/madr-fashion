# MADR Fashion Brand - Deployment Guide

## Quick Start (Local)
```bash
docker-compose up --build
```

## Deploy to Railway.app (Recommended - Free)

### Step 1: Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/madr-fashion.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Railway
1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub"
3. Select your repo → Confirm
4. Add PostgreSQL plugin
5. Set environment variables:
   - `SPRING_DATASOURCE_URL=postgresql://${{Postgres.PGUSER}}:${{Postgres.PGPASSWORD}}@${{Postgres.PGHOST}}:5432/madr_fashion`
   - `SPRING_DATASOURCE_USERNAME=${{Postgres.PGUSER}}`
   - `SPRING_DATASOURCE_PASSWORD=${{Postgres.PGPASSWORD}}`
6. Deploy!

**Your link will appear in Railway Dashboard as: `https://your-project.railway.app`**

---

## Alternative: Deploy to Render.com (Free)

1. Go to [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect GitHub
4. Select repository
5. Build Command: `docker build .`
6. Start Command: `docker run ...`
7. Deploy!

---

## Current Local Links
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8080/api`
