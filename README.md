🧩 1️⃣ USER MANAGEMENT
1.1 Sign Up

Endpoint: POST /api/v1/auth/signup

Postman:

Method: POST

URL: http://localhost:3000/api/v1/auth/signup

Body → JSON:

{
  "email": "testuser@example.com",
  "password": "Password123",
  "name": "Test User"
}


Expected Response:

{
  "message": "User registered successfully",
  "user": {
    "_id": "672ee86f9f7b8a...",
    "email": "testuser@example.com",
    "name": "Test User"
  }
}

1.2 Log In

Endpoint: POST /api/v1/auth/login

Postman:

Method: POST

URL: http://localhost:3000/api/v1/auth/login

Body → JSON:

{
  "email": "testuser@example.com",
  "password": "Password123"
}


Expected Response:

{
  "token": "<your JWT token>"
}


📌 Copy this token — you’ll need it for all future requests.

👤 2️⃣ PROFILE MANAGEMENT
2.1 Update Profile

Endpoint: PUT /api/v1/profile

Headers:

Authorization: Bearer <your JWT token>
Content-Type: application/json


Body:

{
  "username": "roshanp",
  "bio": "Backend Developer"
}


Expected Response:

{ "message": "Profile updated successfully" }

2.2 Upload Profile Picture

Endpoint: POST /api/v1/profile/picture

Headers:

Authorization: Bearer <your JWT token>


Body (form-data):

Key	Type	Value
image	File	Choose an image from your PC

Expected Response:

{
  "message": "Profile picture uploaded successfully",
  "profilePicture": "/uploads/profile/<filename>.jpg"
}

🏘️ 3️⃣ COMMUNITY MANAGEMENT
3.1 Create Community

Endpoint: POST /api/v1/communities

Headers:

Authorization: Bearer <your JWT token>
Content-Type: application/json


Body:

{
  "name": "TechTalk",
  "description": "Discuss technology topics"
}


Expected Response:

{
  "message": "Community created successfully",
  "community": {
    "_id": "672ee86f...",
    "name": "TechTalk",
    "description": "Discuss technology topics",
    "creator": "672ee86f...",
    "members": ["672ee86f..."]
  }
}

3.2 Join Community

Endpoint: POST /api/v1/communities/:communityId/join

Example:

http://localhost:3000/api/v1/communities/672ee86f/join


Headers:

Authorization: Bearer <your JWT token>


Expected Response:

{ "message": "Joined community successfully" }


If already joined:

{ "message": "Already a member of this community" }

📚 5️⃣ RESOURCE SHARING
5.1 Share Resource

Endpoint: POST /api/v1/resources

Headers:

Authorization: Bearer <your JWT token>
Content-Type: application/json


Body:

{
  "title": "Web Security",
  "type": "article",
  "link": "https://developer.mozilla.org/en-US/docs/Web/Security"
}


Expected Response:

{
  "message": "Resource shared successfully",
  "resource": {
    "_id": "672ee86f...",
    "title": "Web Security",
    "type": "article",
    "link": "https://developer.mozilla.org/en-US/docs/Web/Security"
  }
}

⚡ QUICK CURL REFERENCE (terminal)

Here are example curl commands for testing quickly:

# SIGNUP
curl -X POST http://localhost:3000/api/v1/auth/signup \
 -H "Content-Type: application/json" \
 -d '{"email":"testuser@example.com","password":"Password123"}'

# LOGIN
curl -X POST http://localhost:3000/api/v1/auth/login \
 -H "Content-Type: application/json" \
 -d '{"email":"testuser@example.com","password":"Password123"}'

# UPDATE PROFILE
curl -X PUT http://localhost:3000/api/v1/profile \
 -H "Authorization: Bearer <token>" \
 -H "Content-Type: application/json" \
 -d '{"username":"roshanp","bio":"Software Developer"}'

# CREATE COMMUNITY
curl -X POST http://localhost:3000/api/v1/communities \
 -H "Authorization: Bearer <token>" \
 -H "Content-Type: application/json" \
 -d '{"name":"TechTalk","description":"Discuss tech trends"}'

# SHARE RESOURCE
curl -X POST http://localhost:3000/api/v1/resources \
 -H "Authorization: Bearer <token>" \
 -H "Content-Type: application/json" \
 -d '{"title":"Intro to REST APIs","type":"article","link":"https://example.com"}'

🧪 Testing Tips

✅ Use Postman collections to save and reuse your routes.
✅ Always include:

Authorization: Bearer <token>


for private routes.
✅ Start MongoDB before running the API:

mongod


✅ Use npm run dev to auto-reload with nodemon.
