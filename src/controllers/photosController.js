class PhotosController {
    constructor(photoModel) {
        this.photoModel = photoModel;
    }

    async uploadPhoto(req, res) {
        try {
            const { image } = req.body;
            const newPhoto = new this.photoModel({ image });
            await newPhoto.save();
            res.status(201).json({ message: 'Photo uploaded successfully!', photo: newPhoto });
        } catch (error) {
            res.status(500).json({ message: 'Error uploading photo', error });
        }
    }

    async getPhotos(req, res) {
        try {
            const photos = await this.photoModel.find();
            res.status(200).json(photos);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving photos', error });
        }
    }
}

export default PhotosController;