# MongoDB Atlas Setup Guide (සිංහලෙන්)

## MongoDB Atlas Cloud Database Setup කරන්නේ කෙසේද?

### 1. MongoDB Atlas Account Create කිරීම

1. **MongoDB Atlas වෙබ් අඩවියට යන්න**
   - https://cloud.mongodb.com වෙත යන්න
   - "Try Free" button එක click කරන්න

2. **Account Create කරන්න**
   - Email address එක enter කරන්න
   - Password එක create කරන්න
   - Account type එක select කරන්න (Free tier recommended)

### 2. Database Cluster Create කිරීම

1. **Cluster Type Select කරන්න**
   - "Shared" option එක select කරන්න
   - "M0 Sandbox" (Free tier) select කරන්න

2. **Cloud Provider & Region Select කරන්න**
   - AWS, Google Cloud, හෝ Azure select කරන්න
   - Sri Lanka ට ආසන්න region එකක් select කරන්න (Singapore recommended)

3. **Cluster Name දෙන්න**
   - "login-cluster" වැනි name එකක් දෙන්න
   - "Create" button click කරන්න

### 3. Database User Create කිරීම

1. **Security → Database Access** section එකට යන්න
2. **"Add New Database User"** click කරන්න
3. **User Details**:
   - Username: `login-user`
   - Password: `your-secure-password` (මතක තබාගන්න!)
   - Built-in Role: `Read and write to any database`
4. **"Add User"** click කරන්න

### 4. Network Access Configure කිරීම

1. **Security → Network Access** section එකට යන්න
2. **"Add IP Address"** click කරන්න
3. **IP Address**:
   - Development සඳහා: `0.0.0.0/0` (සියලු IP addresses)
   - Production සඳහා: ඔබේ server IP address එක
4. **"Confirm"** click කරන්න

### 5. Connection String ලබාගැනීම

1. **"Connect"** button click කරන්න
2. **"Connect your application"** select කරන්න
3. **Driver**: Java
4. **Version**: Latest
5. **Connection string** copy කරගන්න

### 6. Application Properties Update කිරීම

`backend/src/main/resources/application.properties` file එක update කරන්න:

```properties
# MongoDB Configuration
spring.data.mongodb.uri=mongodb+srv://login-user:your-secure-password@login-cluster.xxxxx.mongodb.net/login-db?retryWrites=true&w=majority
```

**Important**: 
- `login-user` යනු ඔබ create කළ username එක
- `your-secure-password` යනු ඔබ create කළ password එක
- `login-cluster.xxxxx.mongodb.net` යනු ඔබේ cluster URL එක

### 7. Database Create කිරීම

1. **"Browse Collections"** click කරන්න
2. **"Create Database"** click කරන්න
3. **Database Name**: `login-db`
4. **Collection Name**: `users`
5. **"Create"** click කරන්න

### 8. Application Test කිරීම

1. **Backend restart කරන්න**:
   ```bash
   cd backend
   mvn spring-boot:run
   ```

2. **Frontend test කරන්න**:
   - http://localhost:3000 වෙත යන්න
   - User registration කරන්න
   - MongoDB Atlas dashboard එකේ data එක check කරන්න

## Troubleshooting

### Connection Error එකක් එන්නේ නම්:

1. **Network Access** check කරන්න
   - IP address එක correct දැයි check කරන්න
   - `0.0.0.0/0` add කර තිබේදැයි check කරන්න

2. **Database User** check කරන්න
   - Username සහ password correct දැයි check කරන්න
   - User role `Read and write` permissions ඇතිදැයි check කරන්න

3. **Connection String** check කරන්න
   - URI format correct දැයි check කරන්න
   - Special characters URL encoded කර තිබේදැයි check කරන්න

### Security Tips:

1. **Environment Variables** use කරන්න
   ```properties
   spring.data.mongodb.uri=${MONGODB_URI}
   ```

2. **Strong Password** use කරන්න
   - At least 8 characters
   - Mix of letters, numbers, symbols

3. **Production** සඳහා:
   - Specific IP addresses only allow කරන්න
   - VPC peering use කරන්න
   - Encryption at rest enable කරන්න

## Benefits of MongoDB Atlas:

✅ **Cloud-based** - No local database setup required  
✅ **Scalable** - Automatically scales with your needs  
✅ **Secure** - Built-in security features  
✅ **Backup** - Automatic backups  
✅ **Monitoring** - Real-time monitoring and alerts  
✅ **Free Tier** - 512MB storage free  

## Next Steps:

1. **Environment Variables** setup කරන්න
2. **Production Configuration** optimize කරන්න
3. **Backup Strategy** plan කරන්න
4. **Monitoring** setup කරන්න

MongoDB Atlas setup කිරීමෙන් පසු ඔබේ application එක cloud database එකක් use කරමින් run වෙනවා! 