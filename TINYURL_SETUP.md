# TinyURL Configuration Guide

## How to Configure https://tinyurl.com/atheena Manually

### Option 1: Using TinyURL Website (Recommended)

1. **Go to TinyURL:** https://tinyurl.com/
2. **Paste your long URL:**
   ```
   https://30f73660c9d155c0-152-56-165-1.serveousercontent.com/
   ```
3. **Click "Customize Your URL"** and enter: `atheena`
4. **Click "Make TinyURL"**

### Option 2: Direct Short URLs (Works Now!)

Instead of TinyURL, use these working short URLs:

**Primary (Auto-redirects):**
```
https://30f73660c9d155c0-152-56-165-1.serveousercontent.com/
```

**Full URL:**
```
https://30f73660c9d155c0-152-56-165-1.serveousercontent.com/control-panel/
```

### Option 3: Create Local Redirect (Advanced)

You can create a short redirect service locally using Node.js:

```javascript
// Add to index.js
app.get('/a', (req, res) => {
    res.redirect('/control-panel/');
});
```

This creates: `http://localhost:5000/a` → redirects to control panel

---

## After Configuration

Once configured at TinyURL:

**Android Installation:**
1. Open Chrome
2. Visit: `https://tinyurl.com/atheena`
3. Menu → "Install app"
4. Done! ✅

---

## Testing

Verify TinyURL Works:
```bash
curl -L https://tinyurl.com/atheena
```

This should return the control panel HTML.
