const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path'); // Add this line

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect('mongodb://localhost:27017/webcamdb');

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

app.listen(3000, () => console.log('Server running on http://localhost:3000'));