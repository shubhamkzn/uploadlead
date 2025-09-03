// middleware/upload.js
import multer from 'multer';
import path from 'path';
import fs from 'fs';

const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    // Use temporary filename - will be renamed in controller after we have email and external ID
    const timestamp = Date.now();
    const randomId = Math.random().toString(36).substring(2, 10);
    const sanitized = file.originalname.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9._-]/g, '_');
    const tempFilename = `temp_${timestamp}_${randomId}_${sanitized}`;
    cb(null, tempFilename);
  }
});

// File filter logic
const fileFilter = (req, file, cb) => {
  const allowedGenericMimes = [
    'application/pdf', 'image/png', 'image/jpeg', 'image/jpg',
    'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'audio/mpeg', 'video/mp4', 'text/plain', 'application/rtf'
  ];

  if (file.fieldname === 'retainer_pdf') {
    if (file.mimetype === 'application/pdf') return cb(null, true);
    return cb(new Error('Retainer must be a PDF file.'));
  }

  if (file.fieldname === 'files') {
    if (allowedGenericMimes.includes(file.mimetype)) return cb(null, true);
    return cb(new Error(`Invalid file type "${file.mimetype}" in files upload. Allowed types: ${allowedGenericMimes.join(', ')}`));
  }

  return cb(new Error(`Unexpected field: ${file.fieldname}`));
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB per file
    files: 5 // Maximum 5 files total
  }
}).fields([
  { name: 'retainer_pdf', maxCount: 1 },
  { name: 'files', maxCount: 4 }
]);

// Enhanced error handling middleware
const uploadRetainer4files = (req, res, next) => {
  upload(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      console.error('Multer Error:', err);
      
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          success: false,
          message: 'File too large. Maximum size is 50MB per file.',
          error: 'FILE_TOO_LARGE'
        });
      }
      
      if (err.code === 'LIMIT_FILE_COUNT') {
        return res.status(400).json({
          success: false,
          message: 'Too many files. Maximum is 5 files total.',
          error: 'TOO_MANY_FILES'
        });
      }
      
      if (err.code === 'LIMIT_UNEXPECTED_FILE') {
        return res.status(400).json({
          success: false,
          message: 'Unexpected file field. Only "retainer_pdf" and "files" are allowed.',
          error: 'UNEXPECTED_FIELD'
        });
      }
      
      return res.status(400).json({
        success: false,
        message: 'File upload error.',
        error: err.code
      });
    }
    
    if (err) {
      console.error('Upload Error:', err);
      return res.status(400).json({
        success: false,
        message: err.message || 'File upload failed.',
        error: 'UPLOAD_ERROR'
      });
    }
    
    next();
  });
};

export default uploadRetainer4files;