const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const routes = require('./routes/index');

const app = express();

// ✅ Tell Express where to find Pug templates
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

// ✅ Serve static files from the "public" folder
app.use(express.static('public'));

// ✅ Parse form data (application/x-www-form-urlencoded)
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ Use routes
app.use('/', routes);

module.exports = app;
