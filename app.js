const cors = require('cors');

var express = require('express');

var indexRouter = require('./routes/index');
var boardRouter = require('./routes/board');

var app = express();

app.use(cors());
app.use('/', indexRouter);
app.use('/board', boardRouter);

module.exports = app;
