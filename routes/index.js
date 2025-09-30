const express = require('express');
const { check, validationResult } = require('express-validator');

const router = express.Router();

// Show the form (GET request)
router.get('/', function (req, res) {
  res.render('form', { title: 'Registration form' });
});

// Handle form submission (POST request with validation)
router.post(
  '/',
  [
    check('name')
      .isLength({ min: 1 })
      .withMessage('Please enter a name'),
    check('email')
      .isLength({ min: 1 })
      .withMessage('Please enter an email')
  ],
  function (req, res) {
    const errors = validationResult(req);

    if (errors.isEmpty()) {
      // ✅ If no errors, show success message
      res.send('Thank you for your registration!');
    } else {
      // If errors, re-render the form with errors + previous input
      res.render('form', {
        title: 'Registration form',
        errors: errors.array(),
        data: req.body
      });
    }
  }
);

module.exports = router;
