# Deploy Atheena AGI Assistant on Render.com (Free)

Render.com provides **free hosting** with proper whitelisted URLs. No blacklist issues!

---

## **Step 1: Create Render Account**

1. Go to https://render.com
2. Sign up with GitHub or email
3. Create new account (takes 2 minutes)

---

## **Step 2: Prepare Your Project**

Your project is already ready! Just need a few updates:

### Update `backend/package.json`

Change the start script:
```json
"scripts": {
  "start": "node src/index.js",
  "dev": "nodemon src/index.js"
}
```

### Create `render.yaml` in root:

```yaml
services:
  - type: web
    name: atheena-agi
    env: node
    buildCommand: npm install
    startCommand: npm start
    envVars:
      - key: NODE_ENV
        value: production
      - key: PORT
        value: 10000
```

### Create `.gitignore` if not exists:

```
node_modules/
.env
.DS_Store
logs/
uploads/
```

---

## **Step 3: Deploy on Render**

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/atheena-agi
   git push -u origin main
   ```

2. **On Render Dashboard:**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Name: `atheena-agi`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment: Node

3. **Deploy/home/cyticom/kali-mcp/atheena-agi-assistant/TINYURL_SETUP.md* (Takes ~2 minutes)

---

## **Step 4: Get Your Live URL**

After deployment, Render will give you:

```
https://atheena-agi.onrender.com
```

This URL:
✅ Is whitelisted everywhere
✅ Is permanent (doesn't expire)
✅ Supports custom domains
✅ Free tier available
✅ No blacklist issues

---

## **Step 5: Configure Control Panel URL**

Update `frontend/public/script.js`:

```javascript
// For production
const API_BASE_URL = window.location.origin + '/api';

// For development
// const API_BASE_URL = '/api';
```

---

## **Android Installation**

After deployment:

1. Open Chrome on Android
2. Visit: `https://atheena-agi.onrender.com/control-panel/`
3. Menu → "Install app"
4. Done! ✅

---

## **Alternative: Deploy Without GitHub**

If you don't have GitHub:

1. **Use Railway instead:**
   ```bash
   railway init
   railway link
   railway up
   ```

2. **Or use Heroku** (still has free options):
   ```bash
   heroku create atheena-agi
   git push heroku main
   ```

---

## **Why Render?**

| Feature | Render | Serveo | ngrok |
|---------|--------|--------|-------|
| Whitelisted | ✅ Yes | ❌ Often blocked | ⚠️ Limited free |
| Permanent URL | ✅ Yes | ❌ Random | ❌ Changes |
| Free Tier | ✅ Yes | ✅ Yes | ❌ Limited |
| Custom Domain | ✅ Yes | ❌ No | ❌ No |
| Reliability | ✅ High | ⚠️ Medium | ✅ High |

---

## **Questions?**

After deploying on Render, let me know!

