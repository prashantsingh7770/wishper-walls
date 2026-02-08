# 📘 API Documentation

## 📑 Index

### Authentication API Endpoints

1. [POST → /api/signup (Sign Up)](#1-signup)  
2. [POST → /api/login (Login)](#2-login)  
3. [POST → /api/refresh (Get New AccessToken)](#3-refresh-access-token)  

### Notes API Endpoints

4. [GET → /api/all-notes (Get All Notes)](#4-get-all-notes)  
5. [GET → /api/user-notes (Get User Notes)](#5-get-user-notes)  
6. [POST → /api/note (Create New Note)](#6-create-new-note)  
7. [PUT → /api/note/:id (Update Note)](#7-update-note)  
8. [DELETE → /api/note/:id (Delete Note)](#8-delete-note)  

### User API Endpoints

9. [GET → /api/user (Get User Data)](#9-get-user-data)  
10. [PUT → /api/user (Update User Data)](#10-update-user-data)  
11. [DELETE → /api/user (Delete User Data)](#11-delete-user-data)  

---

## 1. SignUp
- **URL**: `/api/signup`  
- **Method**: `POST`  
- **Description**: Creates a new user.
- **Auth Required**: No 

---

## Request

### Body
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "mypassword123"
}
```

## Response
✅201 Created
```json
{
  "message": "User Created",
  "user": {
    "_id": "68a56b55a67dabdef81c85ce",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```
❌ 409 Conflict
```json
{
  "message": "User Already Exists"
}
```


❌ 400 or 500 Bad Request
```json
{
  "message": "Error Message"
}
```

---

## 2. Login
- **URL**: `/api/login`  
- **Method**: `POST`  
- **Description**: Authenticate the User.  
- **Auth Required**: No

---

## Request


### Body
```json
{
  "email":"s@gmail.com",
  "password":"s"
}
```

## Response
✅200 Login Matches
```json
{
  "message": "Login Successfull",
  "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OGE1NmI1NWE2N2RhYmRlZjgxYzg1Y2UiLCJpYXQiOjE3NTU2NzIxNTIsImV4cCI6MTc1NTY3MzA1Mn0.o45oO2Z9VA8tJfAur-DckrCoDl3K-4O658QaEGXBbh4",
  "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OGE1NmI1NWE2N2RhYmRlZjgxYzg1Y2UiLCJpYXQiOjE3NTU2NzIxNTIsImV4cCI6MTc1NTc1ODU1Mn0.Z-7V8v-sX7aDHFow4_wo5i-ithgaZG-SICqPjWWfCyg",
  "user": {
    "_id": "68a56b55a67dabdef81c85ce",
    "name": "s",
    "email": "s@gmail.com"
  }
}
```

❌ 404 User Not found
```json
{
  "message": "User Not Found"
}
```
❌ 401 Wrong Password
```json
{
  "message": "Invalid Credentials"
}
```
❌ 500 Error
```json
{
  "message": "Error Message"
}
```


## 3. Refresh Access Token
- **URL**: `/api/refresh`  
- **Method**: `POST`  
- **Description**: By providing the Refresh Token, we get new Access Token.
- **Auth Required**: No 

---

## Request

### Body
```json
{
  "refreshToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OGE1NmI1NWE2N2RhYmRlZjgxYzg1Y2UiLCJpYXQiOjE3NTU2NzM5MzIsImV4cCI6MTc1NTc2MDMzMn0.8mAGD3VKY2d57lezdaBzkW6TFTj_i5Gyj5H_7GI7jQ0"
}
```

## Response
✅201 Created
```json
{
  "message": "New AccessToken Issued",
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OGE1NmI1NWE2N2RhYmRlZjgxYzg1Y2UiLCJpYXQiOjE3NTU2NzM5NjEsImV4cCI6MTc1NTY3NDg2MX0.6jgjTsVXFDbCGdU9NfWMVSOZA-iPdnEM-Hz6wRT3GkM"
}
```
❌ 401 UnAuthorized
```json
{
  "message": "Refresh Token Missing"
}
```

❌ 400 or 500 Bad Request
```json
{
  "message": "Error Message"
}
```

---


## 4. Get ALL Notes
- **URL**: `/api/all-notes`  
- **Method**: `GET`  
- **Description**: Get all notes.
- **Auth Required**: Yes

---

## Request

### Headers
```json
{
  "Authorization": "Bearer <token>"
}
```

## Response
✅200 Success
```json
{
  "message": "Fetched Successfully",
  "notes": [
    {
      "_id": "68a56340407b793793198230",
      "note": "Evening chai at Indiranagar ☕",
      "mood": "happy",
      "userId": "64f1a1b2c3d4e5f678901234",
      "latitude": 12.9716,
      "longitude": 77.6412,
      "__v": 0,
      "createdAt": "2025-08-20T05:55:12.281Z",
      "updatedAt": "2025-08-20T05:55:12.281Z"
    },
    {
      "_id": "68a56340407b793793198230",
      "note": "Another message",
      "mood": "happy",
      "userId": "64f1a1b2c3d4e5f678901234",
      "latitude": 13.9716,
      "longitude": 77.6412,
      "__v": 0,
      "createdAt": "2025-08-20T05:55:12.281Z",
      "updatedAt": "2025-08-20T05:55:12.281Z"
    }
  ]
}
```

❌ 400 Bad Request
```json
{
  "message": "Error Message"
}
```

---


## 5. Get User Notes
- **URL**: `/api/user-notes`  
- **Method**: `GET`  
- **Description**: Get only notes of a loginned User.  
- **Auth Required**: ✅ Yes (Bearer Token)  

---

## Request

### Headers
```json
{
  "Authorization": "Bearer <token>"
}
```

### Body
```json
Not needed
```

## Response
✅200 Success
```json
{
  "message": "User Notes Fetched",
  "notes": [
    {
      "_id": "68b552dfb9f2afad011bc07e",
      "note": "Disapper",
      "mood": "happy",
      "userId": "68b551c74ac64f69390943a1",
      "userName":"Amit Sharma",
      "latitude": 12.9716,
      "longitude": 77.6412,
      "expiringAt": "2025-10-01T08:01:35.314Z",
      "expiredChoice": "1month",
      "createdAt": "2025-09-01T08:01:35.314Z",
      "updatedAt": "2025-09-01T08:01:35.314Z",
      "__v": 0
    },
        {
      "_id": "68b552dfb9f2afad011bc07a",
      "note": "Met a old friend",
      "mood": "happy",
      "userId": "68b551c74ac64f69390943a1",      
      "userName":"Priya",
      "latitude": 13.9716,
      "longitude": 77.6412,
      "expiringAt": "2025-10-01T08:01:35.314Z",
      "expiredChoice": "forever",
      "createdAt": "2025-09-01T08:01:35.314Z",
      "updatedAt": "2025-09-01T08:01:35.314Z",
      "__v": 0
    }
  ]
}
```

❌ 400 Bad Request
```json
{
  "message": "Error Message"
}
```

## 6. Create New Note
- **URL**: `/api/note`  
- **Method**: `POST`  
- **Description**: Creates new Note.  
- **Auth Required**: ✅ Yes (Bearer Token)  

---

## Request

### Headers
```json
{
  "Authorization": "Bearer <token>"
}
```

### Body
```json
{
  "note": "Disapper",
  "mood": "happy",
  "latitude": 12.9716,
  "longitude": 77.6412,
  "expiredChoice":"1month"
}
```

## Response
✅201 Created
```json
{
  "data": {
    "note": "first visit to cafe",
    "mood": "happy",
    "userId": "68c51956d1ea825e8e370fb8",
    "userName": "Amit Sharma",
    "latitude": 11.5,
    "longitude": 12,
    "expiringAt": null,
    "expiredChoice": "forever",
    "_id": "68c64c4ec6b61b6a3b473a83",
    "createdAt": "2025-09-14T05:02:06.181Z",
    "updatedAt": "2025-09-14T05:02:06.181Z",
    "__v": 0
  },
  "message": "Note Whispered"
}
```

❌ 400 Bad Request
```json
{
  "message": "Error Message"
}
```


---

## 7. Update Note
- **URL**: `/api/note/:id` 
- **In Frontend**: `/api/note/68b552dfb9f2afad011bc07e`
- **Method**: `PUT`  
- **Description**: Update the note using notes_ID.  
- **Auth Required**: ✅ Yes (Bearer Token)  

---

## Request

### Headers
```json
{
  "Authorization": "Bearer <token>"
}
```

### Body
```json
{
  "note": "updated message.. haha"
}
```

## Response
✅200 Success
```json
{
  "message": "Note Updated",
  "data": {
    "_id": "68b552dfb9f2afad011bc07e",
    "note": "updated message.. haha",
    "mood": "happy",
    "userId": "68b551c74ac64f69390943a1",
    "latitude": 12.9716,
    "longitude": 77.6412,
    "expiringAt": "2025-10-01T08:01:35.314Z",
    "expiredChoice": "1month",
    "createdAt": "2025-09-01T08:01:35.314Z",
    "updatedAt": "2025-09-01T08:13:50.788Z",
    "__v": 0
  }
}
```

❌ 400 Bad Request
```json
{
  "message": "Error Message"
}
```

---

## 8. Delete Note
- **URL**: `/api/note/:id` 
- **In Frontend**: `/api/note/68b552dfb9f2afad011bc07e` 
- **Method**: `DELETE`  
- **Description**: Delete the note using notes_ID.  
- **Auth Required**: ✅ Yes (Bearer Token)  

---

## Request

### Headers
```json
{
  "Authorization": "Bearer <token>"
}
```

### Body
```json
Not needed
```

## Response
✅200 Success
```json
{
  "message": "Note Deleted"
}
```

❌ 400 Bad Request
```json
{
  "message": "Error Message"
}
```

---


## 9. Get User Data
- **URL**: `/api/user` 
- **Method**: `GET`  
- **Description**: Get the details of the user (excluding `password`).  
- **Auth Required**: ✅ Yes (Bearer Token)  

---

## Request

### Headers
```json
{
  "Authorization": "Bearer <token>"
}
```

### Body
```json
Not needed
```

## Response
✅200 Success
```json
{
  "message": "User Data Fetched",
  "user": {
    "_id": "68c2665d704d2273b83b0997",
    "name": "s",
    "email": "s@gmail.com",
    "createdAt": "2025-09-11T06:04:13.345Z",
    "updatedAt": "2025-09-11T06:04:13.345Z",
    "__v": 0
  }
}
```

❌ 400 Bad Request
```json
{
  "message": "Error Message"
}
```

---


## 10. Update User Data
- **URL**: `/api/user`  
- **Method**: `PUT`  
- **Description**: Updates the User Data.  
- **Auth Required**: ✅ Yes (Bearer Token)  

---

## Request

### Headers
```json
{
  "Authorization": "Bearer <token>"
}
```

### Body 
```json
{
  "oldPassword":"s",
  "newPassword":"s"
}
```
`or`
```json
{
  "name":"s"
}
```

## Response
✅200 Success
```json
{
  "message": "Profile Updated",
  "user": {
    "_id": "68c2665d704d2273b83b0997",
    "name": "s",
    "email": "s@gmail.com"
  }
}
```

❌ 400 Bad Request
```json
{
  "message": "Error Message"
}
```

---


## 11. Delete User Data
- **URL**: `/api/user` 
- **Method**: `DELETE`  
- **Description**: Delete the User Account along with the User Notes.  
- **Auth Required**: ✅ Yes (Bearer Token)  

---

## Request

### Headers
```json
{
  "Authorization": "Bearer <token>"
}
```

### Body
```json
Not needed
```

## Response
✅200 Success
```json
{
  "message": "Account Deleted"
}
```

❌ 400 Bad Request
```json
{
  "message": "Error Message"
}
```

---