const mongoose = require('mongoose')

const NoteSchema = new mongoose.Schema({
  note: {
    type: String,
    required: true,
    trim: true,
    minlength: 1
  },
  mood: {
    type: String,
    required: true,
    enum: ["happy", "sad", "love", "friendship", "mystery"],
    default: "mystery"
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'users',
    required: true
  },
  userName: {
    type: String,
    ref: 'users',
    required: true
  },
  latitude: {
    type: Number,
    required: true
  },
  longitude: {
    type: Number,
    required: true
  },
  expiringAt: {
    type: Date,
    default: null,
    index: { expires: 0 } 
  },
  expiredChoice: {
    type: String,
    enum: ["1day", "1month", "6months", "1year", "forever"],
    default: "forever"
  }
},
  { timestamps: true }
)

NoteSchema.pre("save", function (next) {
  if (this.expiredChoice === "1day") {
    this.expiringAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
  } else if (this.expiredChoice === "1month") {
    this.expiringAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  } else if (this.expiredChoice === "6months") {
    this.expiringAt = new Date(Date.now() + 6 * 30 * 24 * 60 * 60 * 1000);
  } else if (this.expiredChoice === "1year") {
    this.expiringAt = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);
  } else {
    this.expiringAt = null;
  }
  next();
});

const Note = mongoose.model('notes', NoteSchema)

module.exports = Note