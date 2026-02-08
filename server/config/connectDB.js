const mongoose = require('mongoose')

function connectDB() {
  mongoose.connect(process.env.DB_CONNECTION_URI)
    .then(() => console.log('DB connected successfully 💖'))
    .catch((err) => console.log('Error in DB connection:', err.message))  
}

module.exports = connectDB