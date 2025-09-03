// middlewares/validation.js

import { body } from 'express-validator';

export const validateC2ANec = [
  // Validate a proper email address
  body('email').isEmail(),

  // Require phone number in format: (123) 456-7890
  body('number1').matches(/^\(\d{3}\) \d{3}-\d{4}$/),

  // Optional alt phone number, must match format if present
  body('alt_phone')
    .optional()
    .matches(/^\(\d{3}\) \d{3}-\d{4}$/),

  // Validate 'date_of_birth' in MM/DD/YYYY format using regex
  // Accepts months 01–12, days 01–31, and years 1900–2099
  body('date_of_birth')
    .matches(/^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/(19|20)\d\d$/)
    .withMessage('Invalid date format. Use MM/DD/YYYY'),

  // Ensure first and last name are not empty
  body('first_name').notEmpty(),
  body('last_name').notEmpty()
];
