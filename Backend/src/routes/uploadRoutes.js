import { Router } from 'express';
import { upload } from '../middleware/multer.middleware.js'; // Adjust path if needed
import { uploadOnCloudinary } from '../utils/cloudinary.js';   // Adjust path if needed
import fs from 'fs';

const router = Router();

router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    const localFilePath = req.file?.path;

    if (!localFilePath) {
      return res.status(400).json({ message: 'File is missing from request.' });
    }

    const cloudinaryResponse = await uploadOnCloudinary(localFilePath);

    if (!cloudinaryResponse) {
      // The upload utility already unlinked the file on failure
      return res.status(500).json({ message: 'Error uploading to Cloudinary.' });
    }

    // Cleanup the local file after a successful upload
    fs.unlinkSync(localFilePath);

    return res.status(200).json({
      message: 'File uploaded successfully.',
      url: cloudinaryResponse.url,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal server error.' });
  }
});

export default router;