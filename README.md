# 📸 Webcam Photo Database Application

A full-stack web application that captures photos from a user's webcam and stores them in a MongoDB database. Built with Express.js, MongoDB, and vanilla JavaScript.

## ⚠️ Disclaimer

**This application is for educational purposes only.** It is designed to demonstrate webcam integration, database operations, and full-stack web development concepts. 

**Important Notice:**
- Do NOT use this application for any illegal purposes
- Do NOT use this to capture or store images without proper consent
- Always respect user privacy and comply with local laws regarding data collection
- Ensure you have explicit permission before capturing anyone's image
- This tool should only be used in legal, ethical, and authorized contexts

The developers and contributors are not responsible for any misuse of this application. Users are solely responsible for ensuring their use complies with all applicable laws and regulations.

## ✨ Features

- 🎥 Real-time webcam access and photo capture
- 💾 Automatic photo storage in MongoDB
- 🖼️ Base64 image encoding for easy database storage
- 🚀 Simple and intuitive user interface
- ⚡ Fast and responsive Express.js backend
- 🔄 CORS enabled for cross-origin requests

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB (with Mongoose ODM)
- **Frontend**: HTML5, CSS3, JavaScript
- **APIs**: WebRTC MediaDevices API for webcam access

## 📁 Project Structure

```
webcam-photo-db-app/
├── src/
│   ├── server.js                    # Main server entry point
│   ├── db/
│   │   └── index.js                 # Database connection and models
│   ├── routes/
│   │   └── photos.js                # Photo routes
│   ├── controllers/
│   │   └── photosController.js      # Photo business logic
│   └── public/
│       └── webcam_simulation.html   # Frontend webcam interface
├── package.json                      # Dependencies and scripts
└── README.md                         # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas account)
- A modern web browser with webcam support

### Local Development Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd webcam-photo-db-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure MongoDB:**
   
   **For local MongoDB:**
   - Make sure MongoDB is running on `mongodb://localhost:27017`
   - The app will connect to a database named `webcamdb`

   **For MongoDB Atlas (cloud):**
   - Create a free cluster at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
   - Get your connection string
   - Update the connection string in `src/server.js`

4. **Start the server:**
   ```bash
   npm start
   ```

5. **Access the application:**
   - Open your browser and go to `http://localhost:3000`
   - Allow webcam permissions when prompted
   - The app will automatically capture a photo after 2 seconds

## 🌐 Deployment

### Deploy to Render.com (Recommended)

1. **Set up MongoDB Atlas:**
   - Create a free cluster at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
   - Create a database user and get your connection string
   - Whitelist all IPs (0.0.0.0/0) for Render access

2. **Deploy to Render:**
   - Push your code to GitHub
   - Sign up at [render.com](https://render.com)
   - Create a new "Web Service"
   - Connect your GitHub repository
   - Set environment variables:
     - `MONGODB_URI`: Your MongoDB Atlas connection string
     - `PORT`: 3000 (optional, Render sets this automatically)
   - Deploy!

### Deploy to Railway.app

1. **Prepare MongoDB Atlas** (same as above)
2. Go to [railway.app](https://railway.app)
3. Create new project from GitHub repo
4. Add environment variable: `MONGODB_URI`
5. Deploy automatically

### Deploy to Heroku

```bash
heroku create your-app-name
heroku config:set MONGODB_URI=your-mongodb-connection-string
git push heroku main
```

## 📝 API Endpoints

- `GET /` - Serves the webcam interface
- `POST /upload` - Uploads a captured photo
  - Body: `{ "image": "data:image/png;base64,..." }`
  - Response: `{ "success": true }` or error message

## 🔧 Configuration

### Environment Variables

Create a `.env` file (optional) for local development:

```env
MONGODB_URI=mongodb://localhost:27017/webcamdb
PORT=3000
```

## 📱 Usage

1. Open the application in your browser
2. Grant webcam permissions when prompted
3. The application will automatically:
   - Access your webcam
   - Display the live video feed
   - Capture a photo after 2 seconds
   - Upload the photo to the database
4. Check the console for success/error messages

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🐛 Known Issues

- Webcam access requires HTTPS in production (browsers block HTTP webcam access)
- Large images may take longer to upload depending on network speed

## 🔮 Future Enhancements

- [ ] Gallery view to display all captured photos
- [ ] Delete photo functionality
- [ ] Download captured photos
- [ ] Multiple photo capture support
- [ ] Photo filters and effects
- [ ] User authentication
- [ ] Photo metadata (timestamps, location, etc.)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

Your Name - [Your GitHub](https://github.com/yourusername)

## 🙏 Acknowledgments

- WebRTC API for webcam access
- MongoDB for database solution
- Express.js for the robust backend framework