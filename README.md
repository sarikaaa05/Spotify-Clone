Spotify Clone – Backend

A backend application inspired by Spotify, built using Node.js, Express.js, and MongoDB. It provides APIs for user authentication, music uploads, and album management.

🚀 Tech Stack

- Node.js – JavaScript runtime
- Express.js – Backend framework
- MongoDB – Database
- Mongoose – MongoDB object modeling
- JWT – Authentication
- Multer – File upload handling
- ImageKit – Music file storage

 ✨ Features

- User authentication and authorization
- JWT-based authentication
- Artist authorization middleware
- Music upload functionality
- Album creation and management
- RESTful API architecture
- File upload using Multer
- Cloud storage integration with ImageKit

 📁 Project Structure

```text
main project/
├── src/
│   ├── controllers/
│   ├── db/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   └── services/
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

 ⚙️ Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/sarikaaa05/Spotify-Clone.git
   ```

2. Navigate to the project directory:

   ```bash
   cd Spotify-Clone
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Configure environment variables by creating a `.env` file:

   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
   ```

5. Start the server using the command configured in your `package.json`.

 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /upload | Upload music |
| POST | /album | Create an album |
| GET | / | Fetch all music |

Note: Protected routes require authentication and artist authorization.

 🔐 Security

- Sensitive credentials are stored in environment variables.
- `.env` and `node_modules` are excluded using `.gitignore`.
- Protected routes use authentication and authorization middleware.

 👩‍💻 Author

Sarika Goyal

GitHub: [sarikaaa05](https://github.com/sarikaaa05)
