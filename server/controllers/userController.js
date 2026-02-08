const User = require('../models/User')
const Note = require('../models/Note')
const bcrypt = require('bcrypt')

const getUserHandler = async (req, res) => {
  try {
    const userId = req.userId // frow verifyJWT
    const user = await User.findById(userId).select('-password')
    if (!user) return res.status(404).json({
      message: 'User not Found'
    })

    res.status(200).json({
      message: 'User Data Fetched',
      user: user
    })
  }
  catch (err) {
    res.status(500).json({ message: err.message })
  }
}

const editUserHandler = async (req, res) => {
  try {
    const userId = req.userId // From verifyJWT
    const { name, oldPassword, newPassword } = req.body

    const user = await User.findById(userId)
    if (!user) return res.status(404).json({ message: 'User not Found' })

    let updated = false

    // ✅ Update name if provided
    if (name) {
      user.name = name
      updated = true
    }

    // ✅ Update password if both old & new are provided
    if (oldPassword && newPassword) {
      const isMatch = await bcrypt.compare(oldPassword, user.password)
      if (!isMatch) return res.status(400).json({ message: 'Password is Wrong' })

      const hashedPassword = await bcrypt.hash(newPassword, 10)
      user.password = hashedPassword
      updated = true
    }

    if (!updated) {
      return res.status(400).json({ message: 'No valid fields to update' })
    }

    await user.save()

    res.status(200).json({
      message: 'Profile Updated',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email
      }
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

const deleteUserHandler = async (req, res) => {
  try {
    const userId = req.userId

    const user = await User.findById(userId)
    if (!user) return res.status(404).json({ message: 'User not Found' })

    await Note.deleteMany({ userId: userId })
    await User.findByIdAndDelete(userId)

    res.status(200).json({ message: 'Account Deleted' })
  }
  catch (err) {
    res.status(500).json({ message: err.message })
  }
}

module.exports = { getUserHandler, editUserHandler, deleteUserHandler }

