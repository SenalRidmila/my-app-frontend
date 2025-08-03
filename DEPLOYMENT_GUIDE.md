# 🚀 Free Hosting Guide - Sinhala

## 📱 **Frontend (React) - Vercel එකේ Host කරන්න:**

### **Step 1: Vercel Account එකක් Create කරන්න:**
- https://vercel.com වෙත යන්න
- GitHub account එකෙන් sign up කරන්න

### **Step 2: GitHub Repository එකක් Create කරන්න:**
```bash
# Frontend code එක GitHub එකට push කරන්න
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/login-app-frontend.git
git push -u origin main
```

### **Step 3: Vercel එකේ Deploy කරන්න:**
- Vercel dashboard එකේ **"New Project"** click කරන්න
- GitHub repository එක select කරන්න
- **"Deploy"** click කරන්න

### **Step 4: Environment Variables Set කරන්න:**
Vercel dashboard එකේ:
- **Settings** → **Environment Variables**
- `REACT_APP_API_URL=https://your-backend-url.com`

---

## ⚙️ **Backend (Spring Boot) - Railway/Render:**

### **Option 1: Railway (Recommended)**

#### **Step 1: Railway Account එකක් Create කරන්න:**
- https://railway.app වෙත යන්න
- GitHub account එකෙන් sign up කරන්න

#### **Step 2: Backend Repository එකක් Create කරන්න:**
```bash
# Backend folder එක GitHub එකට push කරන්න
cd backend
git init
git add .
git commit -m "Initial backend commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/login-app-backend.git
git push -u origin main
```

#### **Step 3: Railway එකේ Deploy කරන්න:**
- Railway dashboard එකේ **"New Project"** click කරන්න
- **"Deploy from GitHub repo"** select කරන්න
- Backend repository එක select කරන්න

#### **Step 4: Environment Variables Set කරන්න:**
Railway dashboard එකේ:
- **Variables** tab එකේ:
  ```
  MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.skn3g.mongodb.net/login-db?retryWrites=true&w=majority
  JWT_SECRET=your-super-secret-jwt-key-here
  JWT_EXPIRATION=86400000
  ```

### **Option 2: Render**

#### **Step 1: Render Account එකක් Create කරන්න:**
- https://render.com වෙත යන්න
- GitHub account එකෙන් sign up කරන්න

#### **Step 2: New Web Service Create කරන්න:**
- **"New +"** → **"Web Service"**
- GitHub repository එක connect කරන්න
- **Build Command**: `./mvnw clean install`
- **Start Command**: `./mvnw spring-boot:run`

---

## 🔧 **Backend Configuration Updates:**

### **application.properties Update කරන්න:**
```properties
# Production settings
server.port=${PORT:8080}
spring.data.mongodb.uri=${MONGODB_URI}
jwt.secret=${JWT_SECRET}
jwt.expiration=${JWT_EXPIRATION:86400000}

# CORS settings for production
cors.allowed-origins=${CORS_ALLOWED_ORIGINS:https://your-frontend-domain.vercel.app}
```

### **Frontend API URL Update කරන්න:**
`src/Login.js` file එකේ:
```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';
```

---

## 📋 **Deployment Checklist:**

### **Frontend (Vercel):**
- [ ] GitHub repository create කරලා code push කරලා තියෙනවා
- [ ] Vercel account එකක් create කරලා තියෙනවා
- [ ] Environment variables set කරලා තියෙනවා
- [ ] Deploy successful වෙලා තියෙනවා

### **Backend (Railway/Render):**
- [ ] Backend repository create කරලා code push කරලා තියෙනවා
- [ ] Railway/Render account එකක් create කරලා තියෙනවා
- [ ] MongoDB URI environment variable set කරලා තියෙනවා
- [ ] JWT secret environment variable set කරලා තියෙනවා
- [ ] Deploy successful වෙලා තියෙනවා

### **Database (MongoDB Atlas):**
- [ ] MongoDB Atlas cluster එක active වෙලා තියෙනවා
- [ ] Network access එක configure කරලා තියෙනවා (0.0.0.0/0)
- [ ] Database user credentials correct වෙලා තියෙනවා

---

## 🌍 **Final URLs:**

- **Frontend**: https://your-app-name.vercel.app
- **Backend**: https://your-app-name.railway.app
- **Database**: MongoDB Atlas (Cloud)

---

## 🆘 **Common Issues:**

### **CORS Error:**
Backend එකේ CORS configuration එක update කරන්න:
```java
@CrossOrigin(origins = {"https://your-frontend-domain.vercel.app", "http://localhost:3000"})
```

### **MongoDB Connection Error:**
- MongoDB Atlas එකේ Network Access එකේ **"Allow Access from Anywhere"** (0.0.0.0/0) add කරන්න
- Environment variables එකේ MongoDB URI correct වෙලා තියෙනවාද check කරන්න

### **Build Error:**
- Maven version එක correct වෙලා තියෙනවාද check කරන්න
- Java version එක 17 වෙලා තියෙනවාද check කරන්න 