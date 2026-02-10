const express = require('express');
const router = express.Router();
const PhotosController = require('../controllers/photosController');
const photosController = new PhotosController();

// Route to upload a photo
router.post('/upload', photosController.uploadPhoto);

// Route to retrieve all photos
router.get('/', photosController.getAllPhotos);

module.exports = router;