
const mongoose = require('mongoose')
require('dotenv').config()

const connectDB = require('./config/connectDB')
const User = require('./models/User')
const bcrypt = require('bcrypt')
const Note = require('./models/Note')

const sampleUsers = require('./data/sampleUserData')


async function sampleUserCreation() {
  try {
    await User.deleteMany({});
    const userDocs = []

    for (let user of sampleUsers) {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      const newUser = await User.create({
        name: user.name,
        email: user.email,
        password: hashedPassword,
      });

      userDocs.push(newUser)
    }

    console.log("✅ 10 Users created");
    return userDocs
  } catch (err) {
    console.error("Error creating users:", err.message);
  }
}




// Random moods
const moods = ["happy", "sad", "love", "friendship", "mystery"];
// Expire choices
const expireChoices = ["1day", "1month", "6months", "1year", "forever"];

// Random date generator between Aug 1 - Sep 12, 2025
function randomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

async function sampleNoteCreation(users) {
  try {
    await Note.deleteMany({});
    const notes = [];

    for (let i = 0; i < 35; i++) {
      const randomUser = users[Math.floor(Math.random() * users.length)];

      const note = await Note.create({
        note: `Sample note ${i + 1}`,
        mood: moods[Math.floor(Math.random() * moods.length)],
        userId: randomUser._id,
        userName: randomUser.name,
        latitude: 28.6 + Math.random() * 0.1, // Delhi latitude approx
        longitude: 77.2 + Math.random() * 0.1, // Delhi longitude approx
        createdAt: randomDate(new Date("2025-08-01"), new Date("2025-09-12")),
        updatedAt: new Date(),
        expiredChoice: expireChoices[Math.floor(Math.random() * expireChoices.length)],
      });

      notes.push(note);
    }

    console.log("✅ 35 Notes created");
    return notes
  } catch (err) {
    console.error("Error creating notes:", err.message);
  }
}


async function seed() {
  connectDB()
  const users = await sampleUserCreation()
  const notes = await sampleNoteCreation(users)
  mongoose.disconnect()
}

seed()