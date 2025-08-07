
const mongoose = require('mongoose');

const adminConnection = mongoose.createConnection('mongodb://localhost:27017/adminDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

module.exports = adminConnection;
