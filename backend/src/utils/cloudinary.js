const cloudinary = require('cloudinary').v2;

const cloud_name = (process.env.CLOUDINARY_CLOUD_NAME || process.env.CLOUD_NAME || '').trim();
const api_key = (process.env.CLOUDINARY_API_KEY || process.env.CLOUD_API_KEY || '').trim();
const api_secret = (process.env.CLOUDINARY_API_SECRET || process.env.CLOUD_API_SECRET || '').trim();

cloudinary.config({
  cloud_name,
  api_key,
  api_secret,
});

/**
 * Uploads an in-memory file buffer to Cloudinary.
 * @param {Buffer} fileBuffer - The file buffer from Multer memoryStorage.
 * @returns {Promise<Object>} The Cloudinary upload result object containing secure_url.
 */
const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: 'car-dealership',
        resource_type: 'auto',
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }
        resolve(result);
      }
    );
    uploadStream.end(fileBuffer);
  });
};

module.exports = {
  cloudinary,
  uploadToCloudinary,
};
