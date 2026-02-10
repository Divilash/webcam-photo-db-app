const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Use environment variable for MongoDB connection (for deployment) or localhost (for local dev)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/webcamdb';
mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

const PhotoSchema = new mongoose.Schema({
    image: String,
    createdAt: { type: Date, default: Date.now }
});
const Photo = mongoose.model('Photo', PhotoSchema);

// This is the missing piece: A route to handle the main URL
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'webcam_simulation.html'));
});

app.post('/upload', async (req, res) => {
    try {
        console.log("Received:", req.body.image.substring(0, 50) + "...");
        const photo = new Photo({ image: req.body.image });
        await photo.save();
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// Use environment variable for PORT (for deployment) or 3000 (for local dev)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));