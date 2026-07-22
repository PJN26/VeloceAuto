const multer = require('multer');

// Configure memory storage
const storage = multer.memoryStorage();

// Allowed MIME types
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

// File filter function
const fileFilter = (req, file, cb) => {
  if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    const error = new Error('Unsupported file type. Only JPG, JPEG, PNG, and WEBP formats are allowed.');
    error.code = 'LIMIT_UNSUPPORTED_FILE_TYPE';
    cb(error, false);
  }
};

// Create multer instance
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
  fileFilter,
}).single('image');

// Wrapper middleware to catch Multer errors and return clean JSON
const uploadImage = (req, res, next) => {
  upload(req, res, (err) => {
    if (err) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'File size limit exceeded. Maximum size allowed is 5 MB.',
            details: [{ field: 'image', issue: 'File size is too large (max 5 MB)' }],
          },
        });
      }
      if (err.code === 'LIMIT_UNSUPPORTED_FILE_TYPE') {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: err.message,
            details: [{ field: 'image', issue: err.message }],
          },
        });
      }
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: err.message,
          details: [{ field: 'image', issue: err.message }],
        },
      });
    }
    next();
  });
};

module.exports = uploadImage;
