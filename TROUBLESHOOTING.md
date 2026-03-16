# Troubleshooting Guide

## Backend Issues

### MongoDB Connection Error

**Error Message:**
```
MongooseError: Cannot connect to MongoDB
```

**Solutions:**
1. Verify MongoDB service is running
2. Check connection string in `.env`
3. Verify IP address is whitelisted (MongoDB Atlas)
4. Check username and password are correct
5. Ensure database name is correct

**Code:**
```javascript
// Verify your MONGODB_URI looks like this
// mongodb+srv://username:password@cluster.mongodb.net/dbname
```

### Port Already in Use

**Error Message:**
```
EADDRINUSE: address already in use :::5000
```

**Solutions:**
```bash
# Find process using port 5000
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows

# Kill process
kill -9 <PID>  # macOS/Linux
taskkill /PID <PID> /F  # Windows

# Or change PORT in .env
PORT=5001
```

### JWT Secret Not Set

**Error Message:**
```
ReferenceError: JWT_SECRET is undefined
```

**Solution:**
```bash
# Add to .env
JWT_SECRET=your_super_secret_key_min_32_chars_long
```

### File Upload Not Working

**Issues:**
- Images not saving
- Path errors
- Permission denied

**Solutions:**
```bash
# Create uploads directory
mkdir backend/uploads
chmod 755 backend/uploads  # Linux/Mac

# Verify path in .env
UPLOAD_DIR=uploads

# Check destination in productRoutes.js
```

### Memory Leak

**Error Message:**
```
JavaScript heap out of memory
```

**Solutions:**
```bash
# Increase Node memory
NODE_OPTIONS="--max-old-space-size=2048" npm start

# Or update package.json
"scripts": {
  "start": "node --max-old-space-size=2048 src/server.js"
}
```

## Frontend Issues

### API Returns 404/CORS Error

**Error Message:**
```
GET http://localhost:5000/api/products 404
CORS policy has blocked request
```

**Solutions:**
1. Verify backend is running
2. Check API URL in `.env`
```javascript
REACT_APP_API_URL=http://localhost:5000/api
```
3. Verify backend CORS settings
```javascript
// In server.js
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

### .env Not Loading

**Error Message:**
```
API_URL is undefined
```

**Solutions:**
```bash
# Verify .env exists in frontend folder
# Variables must start with REACT_APP_
REACT_APP_API_URL=http://localhost:5000/api

# Restart dev server after changing .env
```

### Token Not Persisting

**Issue:**
```
Login works but token disappears on refresh
```

**Solution:**
- Check localStorage in DevTools
- Verify token is being saved:
```javascript
// In AuthContext
localStorage.setItem('token', response.data.token);
```

###Build Failure

**Error Message:**
```
npm ERR! code ENOSPC
```

**Solutions:**
```bash
# Clear cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install

# Or increase disk space
```

### Blank White Screen

**Debugging:**
1. Open DevTools (F12)
2. Check Console tab for errors
3. Check Network tab for failed requests

**Common Causes:**
- Missing #root in index.html
- Syntax error in App.js
- Missing Provider wrap

```jsx
// Verify in index.js
<App /> is wrapped with providers
<AuthContext><CartContext><AppContext><App /></AppContext></CartContext></AuthContext>
```

### Images Not Loading

**Solutions:**
1. Check image URL format
2. Verify uploads folder exists
3. Check file permissions
4. Verify correct path in code

```javascript
// Should be
/uploads/filename.jpg

// Not
uploads/filename.jpg
```

## Authentication Issues

### Cannot Login

**Debugging Steps:**
1. Verify account exists (check database)
2. Check password is correct
3. Verify email format
4. Check API response in Network tab

**Create Test Account:**
```bash
# In backend folder
node seed.js
```

### Role Verification Failed

**Error Message:**
```
User is not admin
```

**Solutions:**
```javascript
// Check user role in database
// Must be exactly 'admin' or 'user'

// Or check Auth middleware
if (req.user.role !== 'admin') {
  return res.status(403).json({ message: 'Admin access required' });
}
```

### Password Change Not Working

**Check:**
1. Old password is correct
2. New password meets requirements (min 6 chars)
3. Passwords are not identical

## Database Issues

### Duplicate Key Error

**Error Message:**
```
E11000 duplicate key error
```

**Cause:**
Trying to create document with existing unique field (email)

**Solution:**
```javascript
// Check if email exists before registration
const user = await User.findOne({ email });
if (user) {
  return res.status(400).json({ message: 'Email already registered' });
}
```

### Query Timeout

**Solutions:**
1. Add database indexes
2. Optimize queries
3. Increase timeout

```javascript
// In models
userSchema.index({ email: 1 });
productSchema.index({ category: 1 });
```

### Data Not Saving

**Check:**
1. No errors in console
2. Pre-save hooks executing
3. Database connection active
4. Validation passing

```javascript
// Add debugging
userSchema.pre('save', function(next) {
  console.log('Saving user:', this);
  next();
});
```

## Performance Issues

### Slow Page Load

**Solutions:**
1. Minimize bundle size
```bash
cd frontend
npm install analyze-bundle-size
npm run build -- --analyze
```
2. Lazy load routes
3. Optimize images

### High CPU Usage

**Solutions:**
1. Check for infinite loops
2. Optimize database queries
3. Monitor memory usage

```bash
node --inspect src/server.js
# Open chrome://inspect
```

### Slow API Response

**Check:**
1. Database query performance
2. Network latency
3. Server resources

```javascript
// Add timing middleware
app.use((req, res, next) => {
  console.time('request');
  res.on('finish', () => console.timeEnd('request'));
  next();
});
```

## Deployment Issues

### Environment Variables Not Loaded

**Render:**
- Add variables in dashboard > Environment
- Verify names match (.env)
- Restart service after adding

**Vercel:**
- Add in Settings > Environment Variables
- Prefix with REACT_APP_ for frontend
- Redeploy after adding

### Build Fails on Deploy

**Solutions:**
1. Check build logs
2. Verify all dependencies in package.json
3. Test build locally
```bash
npm run build
```
4. Check Node version matches

### 502 Bad Gateway

**Solutions:**
1. Check backend logs
2. Verify MongoDB connection
3. Check memory/CPU limits
4. Restart service

## Getting Help

### Debug Checklist

- [ ] Check browser console for errors
- [ ] Check backend log output
- [ ] Verify .env files are correct
- [ ] Confirm MongoDB connection
- [ ] Test with sample data (seed.js)
- [ ] Clear cache and rebuild
- [ ] Try fresh dependencies install

### Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/)
- [React Docs](https://react.dev/)
- [Stack Overflow Tags](https://stackoverflow.com/questions/tagged/mern)

### Report an Issue

When reporting issues, include:
1. Error message (full stack trace)
2. Steps to reproduce
3. Environment (OS, Node version, etc.)
4. Browser console output
5. Backend log output
