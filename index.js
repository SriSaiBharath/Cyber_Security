
var express = require('express');
var app = express();
app.get('/', function (req, res) {
  res.send('Hello World!');
});
app.get('/time', function (req, res) {
  res.send(new Date().toString());
});
app.get('/date', function (req, res) {
  res.send(new Date().toDateString());
});
app.listen(9000, function () {
  console.log('completed');
});