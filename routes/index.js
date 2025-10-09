const express = require('express');
const { check, validationResult } = require('express-validator');
const path = require('path');
const auth = require('http-auth');
const Registration = require('../models/Registration');

const router = express.Router();

// 🔒 Basic authentication setup
const basic = auth.basic({
  file: path.join(__dirname, '../users.htpasswd'),
});

// ✅ Express-compatible wrapper for basic auth
const requireAuth = (req, res, next) => {
  basic.check(() => next())(req, res);
};

/* ──────────────────────────── ROUTES ──────────────────────────── */

// Show form (GET /)
router.get('/', (req, res) => {
  res.render('form', { title: 'Registration form' });
});

// Protected route for listing all registrations
router.get('/registrations', requireAuth, (req, res) => {
  Registration.find()
    .then((registrations) => {
      res.render('index', { title: 'Listing registrations', registrations });
    })
    .catch((err) => {
      console.error('Find error:', err.message);
      res.status(500).send('Sorry! Something went wrong.');
    });
});

// Handle form submission (POST /)
router.post(
  '/',
  [
    check('name').trim().isLength({ min: 1 }).withMessage('Please enter a name'),
    check('email').trim().isEmail().withMessage('Please enter a valid email'),
  ],
  (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(422).render('form', {
        title: 'Registration form',
        errors: errors.array(),
        data: req.body,
      });
    }

    const registration = new Registration(req.body);
    registration
      .save()
      .then(() => {
        console.log('✅ Registration saved!');
        res.redirect('/registrations');
      })
      .catch((err) => {
        console.error('Save error:', err.message);
        res.status(500).send('Sorry! Something went wrong.');
      });
  }
);

module.exports = router;
